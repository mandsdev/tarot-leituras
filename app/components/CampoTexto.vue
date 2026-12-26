<script setup lang="ts">
  defineOptions({ inheritAttrs: false })
  defineProps<{ id: string; rotulo?: string; erro?: string; prefixo?: string }>()

  const valor = defineModel<string>({ required: true })
</script>

<template>
  <div :class="$attrs.class">
    <label :class="{ errado: erro }" :for="id">
      <span v-if="rotulo">{{ rotulo }}</span>
      <span class="linha">
        <b v-if="prefixo" aria-hidden="true">{{ prefixo }}</b>
        <input
          v-bind="{ ...$attrs, class: undefined }"
          :id="id"
          v-model="valor"
          :name="id"
          :aria-invalid="erro ? true : undefined"
          :aria-describedby="erro ? `${id}-erro` : undefined" />
      </span>
    </label>
    <p v-if="erro" :id="`${id}-erro`">{{ erro }}</p>
  </div>
</template>

<style scoped>
  label {
    display: block;
    padding: 0 2px 5px;
    border-bottom: 1.5px solid var(--ouro);
    cursor: text;
  }

  label:focus-within {
    border-color: var(--roxo);
    box-shadow: 0 1.5px 0 var(--roxo);
  }

  .errado {
    border-color: var(--erro);
  }

  span {
    display: block;
    color: var(--texto);
    font-size: 14px;
  }

  .linha {
    display: flex;
    align-items: center;
    gap: 2px;
  }

  b {
    color: var(--texto);
    font: 400 17px/1.4 var(--sem-serifa);
  }

  input {
    width: 100%;
    min-height: 28px;
    padding: 0;
    border: 0;
    outline: 0;
    background: none;
    color: var(--tinta);
    font: 400 17px/1.4 var(--sem-serifa);
  }

  input:-webkit-autofill,
  input:-webkit-autofill:focus {
    -webkit-text-fill-color: var(--tinta);
    box-shadow: inset 0 0 0 100px var(--papel);
  }

  input::placeholder {
    color: var(--exemplo);
  }

  p {
    margin-top: 6px;
    color: var(--erro);
    font-size: 15px;
  }
</style>
