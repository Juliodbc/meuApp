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

        <IonTitle class="title">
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

          <div
            class="status done"
            v-if="tarefa.concluida"
          >
            Concluída
          </div>

          <div
            class="status pending"
            v-else
          >
            Pendente
          </div>

          <IonButton
            class="action-button"
            @click="concluir"
          >
            Marcar como concluída
          </IonButton>

          <IonButton
            class="pending-button"
            @click="pendente"
          >
            Marcar como pendente
          </IonButton>

          <IonButton
            color="danger"
            class="delete-button"
            @click="abrirConfirmacao"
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
  IonTitle,
  alertController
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

function pendente(){

  if(tarefa.value){
    tarefa.value.concluida = false
  }
}

async function abrirConfirmacao(){

  const alert =
    await alertController.create({

      header: 'Excluir tarefa',

      message:
        'Deseja realmente excluir esta tarefa?',

      cssClass: 'custom-alert',

      buttons: [

        {
          text: 'Cancelar',
          role: 'cancel'
        },

        {
          text: 'Excluir',

          role: 'destructive',

          handler: () => {
            deletar()
          }
        }
      ]
    })

  await alert.present()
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
    rgba(2,6,23,.65);

  backdrop-filter:
    blur(18px);
}

.title{
  color:white;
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

  padding:45px;

  border-radius:35px;

  background:
    rgba(255,255,255,.05);

  border:
    1px solid rgba(255,255,255,.08);

  backdrop-filter:
    blur(18px);

  box-shadow:
    0 20px 60px rgba(0,0,0,.45);
}

h1{

  color:white;

  font-size:52px;

  line-height:1.1;

  margin-bottom:20px;
}

p{

  color:#94a3b8;

  line-height:1.9;

  margin-bottom:30px;

  font-size:16px;
}

.status{

  display:inline-flex;

  padding:10px 18px;

  border-radius:999px;

  font-size:13px;

  font-weight:700;

  margin-bottom:30px;
}

.done{

  background:
    rgba(34,197,94,.15);

  color:#22c55e;
}

.pending{

  background:
    rgba(245,158,11,.15);

  color:#f59e0b;
}

.action-button{

  --background:
    linear-gradient(
      90deg,
      #3b82f6,
      #8b5cf6
    );

  height:55px;

  --border-radius:16px;

  font-weight:700;

  margin-bottom:15px;
}

.pending-button{

  --background:
    linear-gradient(
      90deg,
      #f59e0b,
      #f97316
    );

  height:55px;

  --border-radius:16px;

  font-weight:700;

  margin-bottom:15px;
}

.delete-button{

  height:55px;

  --border-radius:16px;

  font-weight:700;
}
</style>