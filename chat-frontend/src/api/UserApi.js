import axiosClient from "./axiosCLient"

export const UserApi={
    login:(value)=>{
        return axiosClient.post('/login',value)
    },
    register:(user)=>{
       return axiosClient.post('/register',user)
    },
    logout:()=>{
        return axiosClient.post('/logout')
    },
    currentuser:()=>{
        return axiosClient.get('/me')
    },
    getMyQuestions:()=>{
        return axiosClient.get('get-my-questions')
    },
    getMyResponses:()=>{
        return axiosClient.get('/get-my-responses')
    }
}