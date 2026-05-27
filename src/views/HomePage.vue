<template>
  <IonPage>

    <IonContent fullscreen>

      <div class="background"></div>

      <div class="container">

        <div class="hero-card">

          <p class="tag">
            FUTURE PRODUCTIVITY
          </p>

          <h1>
            Organize seu futuro
            com tecnologia.
          </h1>

          <p class="description">
           Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.
          </p>

          <IonButton
            class="enter-button"
            @click="entrar"
          >
            Entrar no sistema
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
  IonButton
} from '@ionic/vue'

import { useRouter } from 'vue-router'

const router = useRouter()

function entrar() {
  router.push('/tabs/tarefas')
}
</script>

<style scoped>

.background {

  position: fixed;
  inset: 0;

  background:

    radial-gradient(
      circle at top left,
      rgba(59,130,246,.25),
      transparent 35%
    ),

    radial-gradient(
      circle at bottom right,
      rgba(168,85,247,.22),
      transparent 35%
    ),

    #020617;
}

.container {

  position: relative;

  width: 100%;
  min-height: 100vh;

  display: flex;
  justify-content: center;
  align-items: center;

  padding: 25px;
}

.hero-card {

  width: 100%;
  max-width: 750px;

  padding: 55px;

  border-radius: 35px;

  background:
    rgba(255,255,255,.05);

  border:
    1px solid rgba(255,255,255,.08);

  backdrop-filter:
    blur(18px);

  box-shadow:
    0 25px 80px rgba(0,0,0,.45);
}

.tag {

  color: #60a5fa;

  letter-spacing: 4px;

  font-size: 13px;

  margin-bottom: 20px;
}

h1 {

  font-size: 62px;

  line-height: 1.1;

  font-weight: 900;

  color: white;

  margin-bottom: 25px;
}

.description {

  color: #94a3b8;

  font-size: 18px;

  line-height: 1.9;

  margin-bottom: 40px;
}

.enter-button {

  --background:
    linear-gradient(
      90deg,
      #3b82f6,
      #8b5cf6
    );

  height: 58px;

  --border-radius: 18px;

  font-size: 16px;

  font-weight: 700;
}

@media(max-width:768px){

  h1{
    font-size:42px;
  }

  .hero-card{
    padding:35px;
  }
}
</style>