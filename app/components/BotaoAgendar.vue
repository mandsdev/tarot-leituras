<script setup lang="ts">
  const props = defineProps<{ mensagem: string }>()

  const cliente = useCliente()
  const pedido = usePedido()
  const criarLink = useContato()

  const link = computed(() => criarLink(props.mensagem))

  async function seguir(): Promise<void> {
    if (link.value) return
    pedido.value = props.mensagem
    await navigateTo(cliente.value ? '/conta' : '/entrar')
  }
</script>

<template>
  <div>
    <BotaoPlaca :href="link" @click="seguir">
      <slot>Agendar minha leitura</slot>
    </BotaoPlaca>
    <ContatoDireto />
  </div>
</template>
