<template>
  <IonPage>

    <IonHeader translucent>

      <IonToolbar class="toolbar">

        <IonButtons slot="start">

          <IonBackButton
            defaultHref="/"
            text=""
          />

        </IonButtons>

        <IonTitle>
          Tarefas
        </IonTitle>

      </IonToolbar>

    </IonHeader>

    <IonContent fullscreen>

      <div class="background"></div>

      <div class="container">

        <div class="create-card">

          <h2>Nova tarefa</h2>

          <IonInput
            v-model="titulo"
            placeholder="Título da tarefa"
          />

          <IonTextarea
            v-model="descricao"
            placeholder="Descrição da tarefa"
          />

          <IonButton @click="adicionar">
            Adicionar tarefa
          </IonButton>

        </div>

        <div
          class="task-card"
          v-for="item in tarefas"
          :key="item.id"
          @click="abrir(item.id)"
        >

          <div>

            <h3>{{ item.titulo }}</h3>

            <p>{{ item.descricao }}</p>

          </div>

          <span
            class="status done"
            v-if="item.concluida"
          >
            Concluída
          </span>

          <span
            class="status pending"
            v-else
          >
            Pendente
          </span>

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
  IonInput,
  IonTextarea,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonButtons,
  IonBackButton
} from '@ionic/vue'

import { ref } from 'vue'

import { tarefas } from '../data/tarefas'

import { useIonRouter } from '@ionic/vue'

const ionRouter = useIonRouter()

const titulo = ref('')
const descricao = ref('')

function adicionar(){

  if(
    !titulo.value.trim() ||
    !descricao.value.trim()
  ) return

  tarefas.value.push({
    id: Date.now(),
    titulo: titulo.value,
    descricao: descricao.value,
    concluida: false
  })

  titulo.value = ''
  descricao.value = ''
}

function abrir(id:number){
  ionRouter.push(`/tabs/tarefas/${id}`)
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
      #0f172a,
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

  padding:25px;

  min-height:100vh;
}

.create-card{

  padding:30px;

  margin-bottom:35px;

  border-radius:30px;

  background:
    rgba(255,255,255,.05);

  border:
    1px solid rgba(255,255,255,.08);

  backdrop-filter:
    blur(14px);
}

h2{

  color:white;

  margin-bottom:20px;

  font-size:32px;
}

ion-input,
ion-textarea{

  --color:white;

  --placeholder-color:#94a3b8;

  background:
    rgba(255,255,255,.05);

  border-radius:15px;

  margin-bottom:18px;

  padding:10px;
}

ion-button{

  --background:
    linear-gradient(
      90deg,
      #3b82f6,
      #8b5cf6
    );

  height:52px;

  --border-radius:15px;

  font-weight:700;
}

.task-card{

  display:flex;

  justify-content:space-between;

  align-items:center;

  gap:20px;

  padding:25px;

  margin-bottom:20px;

  border-radius:25px;

  background:
    rgba(255,255,255,.05);

  border:
    1px solid rgba(255,255,255,.08);

  backdrop-filter:
    blur(14px);

  transition:.3s;
}

.task-card:hover{

  transform:
    translateY(-4px);
}

h3{

  color:white;

  margin-bottom:10px;

  font-size:24px;
}

.task-card p{

  color:#94a3b8;

  line-height:1.7;
}

.status{

  padding:10px 16px;

  border-radius:999px;

  font-size:13px;

  font-weight:700;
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
</style>