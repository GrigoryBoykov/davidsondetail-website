<template>
  <nav class="header-nav">
    <ul class="header-nav__list">
      <LayoutAppNavItem
        v-for="item in items"
        :key="item.label"
        :label="item.label"
        :to="item.to"
        :has-dropdown="item.hasDropdown"
        :children="item.children"
      />
    </ul>
  </nav>
</template>

<script setup>
defineProps({
  items: {
    type: Array,
    required: true,
  },
})
</script>

<style scoped lang="scss">
.header-nav__list {
  display: flex;
  align-items: center;
  gap: 20px;
  margin: 0;
  padding: 0;
  list-style: none;
}
</style>
