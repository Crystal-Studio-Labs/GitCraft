import { NextRequest, NextResponse } from 'next/server';
import { getToken } from 'next-auth/jwt';

export const runtime = 'nodejs';

interface PublishRequestBody {
  markdown?: string;
  mode?: 'pr' | 'commit';
  commitMessage?: string;
}

function ghHeaders(accessToken: string): Record<string, string> {
  return {
    Authorization: `Bearer ${accessToken}`,
    Accept: 'application/vnd.github+json',
    'User-Agent': 'GitCraft-Publish-API',
    'Content-Type': 'application/json',
  };
}

export async function POST(req: NextRequest) {
  const secret = process.env.AUTH_SECRET || process.env.NEXTAUTH_SECRET;
  const isHttps =
    req.url.startsWith('https://') || req.headers.get('x-forwarded-proto') === 'https';

  const token = await getToken({
    req,
    secret,
    secureCookie: isHttps,
  });

  if (!token || !token.accessToken || !token.login) {
    return NextResponse.json(
      { error: 'Sign in with GitHub to publish directly to your profile repository.' },
      { status: 401 }
    );
  }

  let body: PublishRequestBody;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON request body.' }, { status: 400 });
  }

  const markdown = typeof body.markdown === 'string' ? body.markdown : '';
  if (!markdown.trim()) {
    return NextResponse.json({ error: 'README markdown cannot be empty.' }, { status: 400 });
  }
  if (Buffer.byteLength(markdown, 'utf8') > 512 * 1024) {
    return NextResponse.json({ error: 'README markdown exceeds 512 KB limit.' }, { status: 400 });
  }

  const mode: 'pr' | 'commit' = body.mode === 'commit' ? 'commit' : 'pr';
  const owner = token.login;
  const repo = token.login;
  const headers = ghHeaders(token.accessToken);
  const commitMessage =
    (typeof body.commitMessage === 'string' && body.commitMessage.trim()) ||
    'docs: update profile README via GitCraft';

  try {
    // 1. Verify <username>/<username> repository exists
    const repoRes = await fetch(
      `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}`,
      { headers }
    );
    if (repoRes.status === 401 || repoRes.status === 403) {
      return NextResponse.json(
        {
          error:
            'Missing GitHub write permission (public_repo). Please sign out and sign in again to authorize repository publishing.',
          needsReauth: true,
        },
        { status: 403 }
      );
    }
    if (repoRes.status === 404) {
      return NextResponse.json(
        {
          error: `Profile repository ${owner}/${repo} was not found. Create ${owner}/${repo} on GitHub first.`,
        },
        { status: 404 }
      );
    }
    if (!repoRes.ok) {
      return NextResponse.json(
        { error: `GitHub API returned ${repoRes.status} while checking ${owner}/${repo}.` },
        { status: 502 }
      );
    }

    const repoJson = (await repoRes.json()) as { default_branch?: string };
    const defaultBranch = repoJson.default_branch || 'main';

    // 2. Fetch existing README.md SHA if present
    const readmeRes = await fetch(
      `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/contents/README.md?ref=${encodeURIComponent(defaultBranch)}`,
      { headers }
    );
    let existingSha: string | undefined;
    if (readmeRes.ok) {
      const readmeJson = (await readmeRes.json()) as { sha?: string };
      existingSha = readmeJson.sha;
    }

    const contentBase64 = Buffer.from(markdown, 'utf8').toString('base64');

    // 3a. Direct commit mode
    if (mode === 'commit') {
      const putRes = await fetch(
        `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/contents/README.md`,
        {
          method: 'PUT',
          headers,
          body: JSON.stringify({
            message: commitMessage,
            content: contentBase64,
            branch: defaultBranch,
            ...(existingSha ? { sha: existingSha } : {}),
          }),
        }
      );

      if (putRes.status === 401 || putRes.status === 403) {
        return NextResponse.json(
          {
            error:
              'Missing GitHub write permission (public_repo). Please sign out and sign in again to authorize repository publishing.',
            needsReauth: true,
          },
          { status: 403 }
        );
      }
      if (!putRes.ok) {
        return NextResponse.json(
          { error: `Failed to commit README.md (GitHub HTTP ${putRes.status}).` },
          { status: 502 }
        );
      }

      const putJson = (await putRes.json()) as {
        content?: { html_url?: string };
        commit?: { sha?: string; html_url?: string };
      };
      return NextResponse.json({
        mode: 'commit',
        repo: `${owner}/${repo}`,
        branch: defaultBranch,
        url: putJson.commit?.html_url || putJson.content?.html_url || `https://github.com/${owner}/${repo}`,
        commitSha: putJson.commit?.sha,
      });
    }

    // 3b. Pull Request mode
    const refRes = await fetch(
      `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/git/ref/heads/${encodeURIComponent(defaultBranch)}`,
      { headers }
    );
    if (!refRes.ok) {
      return NextResponse.json(
        { error: `Could not resolve base branch ${defaultBranch} (HTTP ${refRes.status}).` },
        { status: 502 }
      );
    }
    const refJson = (await refRes.json()) as { object?: { sha?: string } };
    const baseSha = refJson.object?.sha;
    if (!baseSha) {
      return NextResponse.json({ error: 'Base branch commit SHA not found.' }, { status: 502 });
    }

    const branchName = `gitcraft/readme-${Date.now()}`;
    const createBranchRes = await fetch(
      `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/git/refs`,
      {
        method: 'POST',
        headers,
        body: JSON.stringify({
          ref: `refs/heads/${branchName}`,
          sha: baseSha,
        }),
      }
    );

    if (createBranchRes.status === 401 || createBranchRes.status === 403) {
      return NextResponse.json(
        {
          error:
            'Missing GitHub write permission (public_repo). Please sign out and sign in again to authorize repository publishing.',
          needsReauth: true,
        },
        { status: 403 }
      );
    }
    if (!createBranchRes.ok) {
      return NextResponse.json(
        { error: `Failed to create branch ${branchName} (HTTP ${createBranchRes.status}).` },
        { status: 502 }
      );
    }

    const putBranchRes = await fetch(
      `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/contents/README.md`,
      {
        method: 'PUT',
        headers,
        body: JSON.stringify({
          message: commitMessage,
          content: contentBase64,
          branch: branchName,
          ...(existingSha ? { sha: existingSha } : {}),
        }),
      }
    );
    if (!putBranchRes.ok) {
      return NextResponse.json(
        { error: `Failed to write README.md to branch ${branchName} (HTTP ${putBranchRes.status}).` },
        { status: 502 }
      );
    }

    const prRes = await fetch(
      `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/pulls`,
      {
        method: 'POST',
        headers,
        body: JSON.stringify({
          title: 'Update GitHub profile README via GitCraft',
          head: branchName,
          base: defaultBranch,
          body: 'Updated `README.md` using [GitCraft](https://gitcraft-labs.vercel.app).',
        }),
      }
    );
    if (!prRes.ok) {
      return NextResponse.json(
        { error: `Branch pushed (${branchName}), but opening PR failed (HTTP ${prRes.status}).` },
        { status: 502 }
      );
    }

    const prJson = (await prRes.json()) as { html_url?: string; number?: number };
    return NextResponse.json({
      mode: 'pr',
      repo: `${owner}/${repo}`,
      branch: branchName,
      prNumber: prJson.number,
      url: prJson.html_url || `https://github.com/${owner}/${repo}/pulls`,
    });
  } catch {
    return NextResponse.json({ error: 'Network error while communicating with GitHub.' }, { status: 502 });
  }
}
