import { ref } from 'vue'

export const tarefas = ref([
  {
    id: 1,
    titulo: 'Finalizar projeto',
    descricao: 'Criar interface futurista',
    concluida: false
  },

  {
    id: 2,
    titulo: 'Estudar Vue',
    descricao: 'Aprender rotas e tabs',
    concluida: true
  }
])