<template>
  <IonPage>

    <IonHeader translucent>

      <IonToolbar class="toolbar">

        <IonButtons slot="start">

          <IonBackButton
            defaultHref="/tabs/tarefas"
            text=""
          />

        </IonButtons>

        <IonTitle>
          Detalhes
        </IonTitle>

      </IonToolbar>

    </IonHeader>

    <IonContent fullscreen>

      <div class="background"></div>

      <div class="container">

        <div
          class="card"
          v-if="tarefa"
        >

          <h1>{{ tarefa.titulo }}</h1>

          <p>{{ tarefa.descricao }}</p>

          <IonButton @click="concluir">
            Marcar como concluída
          </IonButton>

          <IonButton
            color="danger"
            @click="deletar"
          >
            Excluir tarefa
          </IonButton>

        </div>

      </div>

    </IonContent>

  </IonPage>
</template>

<script setup lang="ts">
import {
  IonPage,
  IonContent,
  IonButton,
  IonHeader,
  IonToolbar,
  IonButtons,
  IonBackButton,
  IonTitle
} from '@ionic/vue'

import { computed } from 'vue'

import { useRoute } from 'vue-router'

import { tarefas } from '../data/tarefas'

import { useIonRouter } from '@ionic/vue'

const route = useRoute()

const ionRouter = useIonRouter()

const id = Number(route.params.id)

const tarefa = computed(() =>
  tarefas.value.find(t => t.id === id)
)

function concluir(){

  if(tarefa.value){
    tarefa.value.concluida = true
  }
}

function deletar(){

  tarefas.value =
    tarefas.value.filter(
      t => t.id !== id
    )

  ionRouter.back()
}
</script>

<style scoped>

.background{
  position:fixed;
  inset:0;

  background:
    linear-gradient(
      140deg,
      #020617,
      #111827
    );
}

.toolbar{

  --background:
    rgba(2,6,23,.7);

  backdrop-filter:
    blur(18px);
}

.container{

  position:relative;

  min-height:100vh;

  display:flex;

  justify-content:center;
  align-items:center;

  padding:25px;
}

.card{

  width:100%;
  max-width:650px;

  padding:40px;

  border-radius:35px;

  background:
    rgba(255,255,255,.05);

  border:
    1px solid rgba(255,255,255,.08);

  backdrop-filter:
    blur(18px);
}

h1{

  color:white;

  font-size:48px;

  margin-bottom:20px;
}

p{

  color:#94a3b8;

  line-height:1.8;

  margin-bottom:35px;
}

ion-button{

  margin-bottom:15px;

  height:54px;

  --border-radius:16px;

  font-weight:700;
}
</style>