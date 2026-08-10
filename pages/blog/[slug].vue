<template>
  <div class="page-blog-post">
    <BlogPost
      v-if="post"
      :post="post"
    />
  </div>
</template>

<script setup>
import { computed, watchEffect } from 'vue'
import { getBlogPost } from '~/content/pages/blog/posts/index.js'
import { getBlogPostingSchema, toIsoDate } from '~/content/shared/site.js'
import BlogPost from '@/components/blog/Post.vue'

const route = useRoute()
const config = useRuntimeConfig()
const post = computed(() => getBlogPost(String(route.params.slug)))

watchEffect(() => {
  if (!post.value) {
    throw createError({
      statusCode: 404,
      statusMessage: 'Blog post not found',
    })
  }
})

usePageSeo({
  title: () => post.value?.seo.title,
  description: () => post.value?.seo.description,
  image: () => `/og/blog/${route.params.slug}.jpg`,
  type: 'article',
})

useJsonLd(() => {
  if (!post.value) return null
  const iso = toIsoDate(post.value.date)
  return getBlogPostingSchema(
    {
      title: post.value.title,
      description: post.value.seo.description,
      url: `/blog/${post.value.slug}`,
      image: `/og/blog/${post.value.slug}.jpg`,
      datePublished: iso,
      dateModified: iso,
    },
    config.public.siteUrl,
  )
}, 'jsonld-article')
</script>

<style scoped lang="scss"></style>
