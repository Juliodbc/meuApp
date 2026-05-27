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
          Perfil
        </IonTitle>

      </IonToolbar>

    </IonHeader>

    <IonContent fullscreen>

      <div class="background"></div>

      <div class="container">

        <div class="card">

          <h1>Acesso restrito</h1>

          <p>
            Você não possui permissão
            para acessar esta área.
          </p>

        </div>

      </div>

    </IonContent>

  </IonPage>
</template>

<script setup lang="ts">
import {
  IonPage,
  IonContent,
  IonHeader,
  IonToolbar,
  IonButtons,
  IonBackButton,
  IonTitle
} from '@ionic/vue'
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
  max-width:600px;

  padding:45px;

  border-radius:35px;

  text-align:center;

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
}
</style>