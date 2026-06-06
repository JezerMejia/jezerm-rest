<script lang="ts">
  import { onMount } from "svelte";
  import type { PageProps } from "./$types";
  import { simpleFetch } from "$lib/fetch";

  let data: PageProps = $props();

  interface WPPost {
    id: string;
    slug: string;
    status: string;
    title: { rendered: string };
    date: string;

    content: { rendered: string };
  }

  let post: WPPost | null = $state(null);
  let errorMessage = $state("");

  let status: "loading" | "success" | "error" = $state("loading");

  onMount(async () => {
    status = "loading";

    try {
      const response = await simpleFetch("posts/" + data.params.post);
      if (response.ok) {
        const data = await response.json();
        post = data;
        console.log(post);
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

{#if status == "loading"}
  LOADING
{:else if status == "success"}
  {#if post}
    <h1>
      {post.title.rendered}
    </h1>
    <time datetime={post.date}>
      {post.date}
    </time>

    {@html post.content.rendered}
  {/if}
{:else if status == "error"}
  <p>
    {errorMessage}
  </p>
{/if}
