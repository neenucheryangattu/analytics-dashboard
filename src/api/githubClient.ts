import type { GitHubSearchResponse, GitHubRepository } from '../types';

const GITHUB_API_BASE = 'https://api.github.com';

/**
 * Fetches repositories from GitHub API based on search query
 * @param query - Search query (e.g., "language:javascript", "stars:>1000")
 * @param sort - Sort field (stars, forks, updated, etc.)
 * @param order - Sort order (asc or desc)
 * @param perPage - Number of results per page (max 100)
 * @returns Promise with search response
 */
export async function searchRepositories(
  query: string = 'stars:>100',
  sort: string = 'stars',
  order: 'asc' | 'desc' = 'desc',
  perPage: number = 100
): Promise<GitHubSearchResponse> {
  const url = new URL(`${GITHUB_API_BASE}/search/repositories`);
  url.searchParams.append('q', query);
  url.searchParams.append('sort', sort);
  url.searchParams.append('order', order);
  url.searchParams.append('per_page', perPage.toString());

  try {
    const response = await fetch(url.toString(), {
      headers: {
        Accept: 'application/vnd.github.v3+json',
      },
    });

    if (!response.ok) {
      throw new Error(`GitHub API error: ${response.status} ${response.statusText}`);
    }

    const data: GitHubSearchResponse = await response.json();
    
    // Log API response for debugging
    console.log('GitHub API Response:', {
      total_count: data.total_count,
      incomplete_results: data.incomplete_results,
      items_count: data.items.length,
      first_item: data.items[0] || null,
      full_response: data,
    });
    
    return data;
  } catch (error) {
    if (error instanceof Error) {
      throw new Error(`Failed to fetch repositories: ${error.message}`);
    }
    throw new Error('Failed to fetch repositories: Unknown error');
  }
}

 //Fetches trending repositories (last 30 days, sorted by stars)

export async function fetchTrendingRepositories(): Promise<GitHubRepository[]> {
  const thirtyDaysAgo = new Date();
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
  const dateStr = thirtyDaysAgo.toISOString().split('T')[0];
  
  const query = `created:>${dateStr} stars:>10`;
  const response = await searchRepositories(query, 'stars', 'desc', 100);
  return response.items;
}


 //Fetches popular repositories across different languages
 
export async function fetchPopularRepositories(): Promise<GitHubRepository[]> {
  const response = await searchRepositories('stars:>1000', 'stars', 'desc', 100);
  return response.items;
}

