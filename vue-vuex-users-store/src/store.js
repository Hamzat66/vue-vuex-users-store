import Vuex from 'vuex'




export default new Vuex.Store({

    state: {
        users: [
            { id: 1, name: "МАНКИЕВ", age: 23,image:"https://avatars.mds.yandex.net/i?id=5330295b89fa21345e340616035d1a22_l-16307997-images-thumbs&n=13" }
        ]
    },
    mutations:{
        ADD_USER(state,user){
            state.users.push(user)
        }
    },
    actions:{
        addUser({commit}, userData){
            commit('ADD_USER',{
                id: Date.now(),
                name:userData.name,
                age:userData.age,
                image:userData.image
            })
        }
    }
})