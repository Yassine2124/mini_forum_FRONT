import axiosClient from "./axiosCLient"

export const QuestionApi={
    addQuestions:(question)=>{
        return axiosClient.post('/question',question)
    },
    getAllQuestions:()=>{
        return axiosClient.get('/question')
    },
   addResponse: (response,id)=>{
        return axiosClient.post(`/question/${id}/response`,response)
   }
}