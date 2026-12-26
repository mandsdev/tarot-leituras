<script setup lang="ts">
  import type { DataNascimento } from '~/utils/matriz'

  defineProps<{ id: string; titulo: string }>()

  const data = defineModel<DataNascimento>({ required: true })
</script>

<template>
  <fieldset>
    <legend>{{ titulo }}</legend>
    <label>
      <span>Dia</span>
      <input
        :id="`${id}-dia`"
        v-model="data.dia"
        inputmode="numeric"
        maxlength="2"
        placeholder="14"
        autocomplete="off" />
    </label>
    <label>
      <span>Mês</span>
      <input
        :id="`${id}-mes`"
        v-model="data.mes"
        inputmode="numeric"
        maxlength="2"
        placeholder="03"
        autocomplete="off" />
    </label>
    <label>
      <span>Ano</span>
      <input
        :id="`${id}-ano`"
        v-model="data.ano"
        inputmode="numeric"
        maxlength="4"
        placeholder="1998"
        autocomplete="off" />
    </label>
  </fieldset>
</template>

<style scoped>
  fieldset {
    display: grid;
    grid-template-columns: 1fr 1fr 1.3fr;
    gap: 10px;
    margin: 0;
    padding: 0;
    border: 0;
  }

  legend {
    margin-bottom: 8px;
    padding: 0;
    font-weight: 700;
  }

  label {
    position: relative;
    display: block;
    padding: 11px 16px 8px;
    border: 1px solid var(--borda-campo);
    border-radius: 12px;
    background: var(--campo);
    cursor: text;
  }

  label:focus-within {
    border-color: var(--roxo);
  }

  span {
    display: block;
    color: var(--texto);
    font-size: 14px;
  }

  input {
    width: 100%;
    padding: 0;
    border: 0;
    outline: 0;
    background: none;
    font: 400 21px/1.4 var(--sem-serifa);
  }

  input:-webkit-autofill,
  input:-webkit-autofill:focus {
    -webkit-text-fill-color: var(--tinta);
    box-shadow: inset 0 0 0 100px var(--campo);
  }

  input::placeholder {
    color: var(--exemplo);
  }
</style>
