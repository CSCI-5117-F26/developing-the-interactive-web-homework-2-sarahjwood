<script lang="ts">
    import { page } from '$app/state';
    import { enhance } from '$app/forms';
    import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';

    let { form } = $props();
    const category = $derived(page.params.category);
</script>

<div>
    <h1>My Christmas List 🎄</h1>
    <h2>Category: { category }</h2>

    {#if form?.error}
    <p class="error">{form.error}</p>
    {/if}

    <form method="POST" action="?/create" use:enhance>
        <label for="description">Add an item:</label>
        <div class="add-row">
            <input
                id="description"
                name="description"
                value={form?.description ?? ''}
                autocomplete="off"
                required
            />
            <button class="add-btn" type="submit">Add</button>
        </div>
    </form>

    <ul class="items">
        {#each [...page.data.items].filter((item) => !item.purchased && item.category === category).reverse() as item (item.id) }
            <li>
                <form method="POST" action="?/toggle" use:enhance class="item-form">
                    <input type="hidden" name="id" value={item.id} />
                    <a href={`/todo/${item.id}`} class="item-summary">
                        {item.description}
                    </a>
                    <button aria-label="purchased">Purchased</button>
                </form>
            </li>
        {/each}
    </ul>
	<button type="button" onclick={() => goto(resolve('/todos'))}>Home</button>
</div>