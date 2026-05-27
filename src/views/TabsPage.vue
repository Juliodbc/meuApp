<template>
  <IonPage>

    <IonTabs>

      <IonRouterOutlet />

      <IonTabBar slot="bottom" class="custom-tabs">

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

  --background:
    rgba(15,23,42,.95);

  border-top:
    1px solid rgba(255,255,255,.08);

  backdrop-filter:
    blur(20px);

  height: 100px;
}

ion-tab-button {

  --color: #64748b;
  --color-selected: #60a5fa;

  transition: .3s;
}

ion-tab-button ion-icon {

  font-size: 24px;

  margin-bottom: 5px;
}

ion-tab-button ion-label {

  font-size: 12px;

  font-weight: 600;
}
</style>