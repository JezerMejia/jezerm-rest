<script lang="ts">
  import { simpleFetch } from "$lib/fetch";
  import { onMount } from "svelte";

  interface WPSimplePost {
    id: string;
    slug: string;
    status: string;
    title: { rendered: string };
    date: string;
  }

  let posts: WPSimplePost[] = $state([]);
  let errorMessage = $state("");

  let status: "loading" | "success" | "error" = $state("loading");

  onMount(async () => {
    status = "loading";

    try {
      const response = await simpleFetch("posts?_fields=id,title,date,slug,status&per_page=100");
      if (response.ok) {
        const data = await response.json();
        posts = data;
      } else {
        throw new Error(`HTTP Error code: ${response.status}, reason: ${response.statusText}`);
      }
      status = "success";
    } catch (error: unknown) {
      status = "error";
      errorMessage = (error as Error).message;
    }
  });
</script>

<h1>Lista de Posts</h1>

{#if status == "loading"}
  LOADING
{:else if status == "success"}
  <ul>
    {#each posts as post}
      <li>
        <a href="/post/{post.id}">
          {post.date} -
          {post.title.rendered}
        </a>
      </li>
    {/each}
  </ul>
{:else if status == "error"}
  <p>
    {errorMessage}
  </p>
{/if}
