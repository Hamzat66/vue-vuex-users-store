<script>

import {mapActions} from "vuex";


export default {
  data() {
    return {
      newUser: {
        name: "",
        age: "",
        image: "",
      }
    }
  },
methods:{
  addUser(){
    this.$store.dispatch("addUser",{
      name:this.newUser.name,
      age: Number(this.newUser.age),
      image:this.newUser.image
    })
  }
}}



</script>

<template>
  <div class="add-form">

    <h3>Добавить пользователей</h3>
    <input type="text" v-model="newUser.name" placeholder="Имя...">
    <input type="number" v-model="newUser.age" placeholder="Возраст...">
    <input type="text" v-model="newUser.image" placeholder="Картинка">
    <button @click="addUser">Добавить</button>
  </div>
















  <div class="user-list">
    <h3>Список пользователей</h3>
    <div class="card" v-for="user in $store.state.users" :key="user.id">
      <img width="100px" :src="user.image" />
      <h4>Имя:{{ user.name }}</h4>
      <p>{{ user.age }}</p>
    </div>


  </div>
</template>

<style scoped>
.card {
  background: #00c3ff;
  width: 161px;
  border-radius: 10px;
  padding: 15px;
  color: rgb(0, 0, 0);
  transition: transform 100ms ease;
  text-align: center;
  margin-bottom: 10px;
}


.card:hover {
  transform: scale(1.1);
}
</style>
