<template>
  <IonPage>

    <IonTabs>

      <IonRouterOutlet />

      <IonTabBar
        slot="bottom"
        class="custom-tabs"
      >

        <IonTabButton
          tab="tarefas"
          href="/tabs/tarefas"
        >
          <IonIcon :icon="gridOutline" />
          <IonLabel>Tarefas</IonLabel>
        </IonTabButton>

        <IonTabButton
          tab="perfil"
          href="/tabs/perfil"
        >
          <IonIcon :icon="personOutline" />
          <IonLabel>Perfil</IonLabel>
        </IonTabButton>

      </IonTabBar>

    </IonTabs>

  </IonPage>
</template>

<script setup lang="ts">
import {
  IonPage,
  IonTabs,
  IonRouterOutlet,
  IonTabBar,
  IonTabButton,
  IonIcon,
  IonLabel
} from '@ionic/vue'

import {
  gridOutline,
  personOutline
} from 'ionicons/icons'
</script>

<style scoped>

.custom-tabs {

  --background: transparent;

  position: absolute;

  left: 50%;
  bottom: 20px;

  transform: translateX(-50%);

  width: 92%;
  max-width: 430px;

  height: 78px;

  padding: 10px;

  border-radius: 28px;

  background:
    rgba(15,23,42,.82);

  backdrop-filter:
    blur(18px);

  border:
    1px solid rgba(255,255,255,.08);

  box-shadow:
    0 10px 40px rgba(0,0,0,.45);
}

ion-tab-button {

  --color: #64748b;
  --color-selected: #60a5fa;

  border-radius: 18px;

  transition: .3s;
}

ion-tab-button.tab-selected {

  background:
    rgba(59,130,246,.12);
}

ion-tab-button ion-icon {

  font-size: 24px;

  margin-bottom: 5px;
}

ion-tab-button ion-label {

  font-size: 12px;

  font-weight: 700;
}
</style>