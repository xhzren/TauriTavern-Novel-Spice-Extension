<script setup lang="ts">
const props = withDefaults(defineProps<{
    title: string;
    message: string;
    confirmLabel?: string;
    cancelLabel?: string;
    danger?: boolean;
}>(), {
    confirmLabel: '确定',
    cancelLabel: '取消',
    danger: false,
});

const emit = defineEmits<{
    confirm: [];
    cancel: [];
}>();
</script>

<template>
  <div class="ns-modal-backdrop" @click.self="emit('cancel')">
    <div class="ns-modal ns-confirm">
      <header class="ns-modal-head">
        <div>
          <h3>{{ props.title }}</h3>
        </div>
      </header>
      <div class="ns-modal-body">
        <p class="ns-confirm-message">{{ props.message }}</p>
      </div>
      <footer class="ns-modal-foot">
        <span class="ns-spacer"></span>
        <button class="ns-btn" @click="emit('cancel')">{{ props.cancelLabel }}</button>
        <button
          class="ns-btn"
          :class="props.danger ? 'ns-btn--danger-solid' : 'ns-btn--primary'"
          @click="emit('confirm')"
        >
          {{ props.confirmLabel }}
        </button>
      </footer>
    </div>
  </div>
</template>

<style scoped>
.ns-confirm {
  width: min(100%, 420px);
}

.ns-confirm-message {
  margin: 0;
  font-size: 14px;
  line-height: 1.7;
  color: var(--ttce-text);
  white-space: pre-wrap;
  word-break: break-word;
}
</style>
