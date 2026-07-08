import axiosClient from "./axiosClient"

export const UserApi={
    login:(value)=>{
        return axiosClient.post('/login',value)
    },
    register:(user)=>{
        return axiosClient.post('/register',user, {
            headers: {
                'Content-Type': 'multipart/form-data'
            }
        })
    },
    currentUser:()=>{
        return axiosClient.get('/me')
    },
    logout:()=>{
        return axiosClient.post('/logout')
    },
    getMyQuestions:()=>{
        return axiosClient.get('/get-my-questions')
    },
    getMyResponses:()=>{
        return axiosClient.get('/get-my-responses')
    },
}