<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-title>Tarefas</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding">

      <!-- INPUT -->
      <ion-card>
        <ion-card-content>
          <ion-item>
            <ion-input
              v-model="novaTarefa"
              placeholder="Nova tarefa..."
            />
            <ion-button @click="adicionarNova">
              <ion-icon :icon="add"></ion-icon>
            </ion-button>
          </ion-item>
        </ion-card-content>
      </ion-card>

      <!-- BUSCA -->
      <ion-item>
        <ion-input
          v-model="busca"
          placeholder="Buscar tarefa..."
        />
      </ion-item>

      <!-- FILTROS -->
      <ion-segment v-model="filtroAtivo">
        <ion-segment-button value="todas">Todas</ion-segment-button>
        <ion-segment-button value="pendentes">Pendentes</ion-segment-button>
        <ion-segment-button value="feitas">Feitas</ion-segment-button>
      </ion-segment>

      <!-- LISTA -->
      <CardTarefa
        v-for="tarefa in filtradas"
        :key="tarefa.id"
        :tarefa="tarefa"
        @remover="remover"
        @concluir="concluir"
      />

      <!-- CONTADOR -->
      <ion-text>
        Pendentes: {{ totalPendentes }}
      </ion-text>

    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { add } from 'ionicons/icons'

import CardTarefa from '../components/CardTarefa.vue'
import { useTarefas } from '../composables/useTarefas'

const {
  busca,
  filtroAtivo,
  filtradas,
  totalPendentes,
  adicionar,
  remover,
  concluir
} = useTarefas()

const novaTarefa = ref('')

function adicionarNova() {
  adicionar(novaTarefa.value)
  novaTarefa.value = ''
}
</script>

<style scoped>
ion-segment {
  margin: 16px 0;
}

ion-card {
  border-radius: 12px;
}
</style>