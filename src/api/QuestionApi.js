import axiosClient from "./axiosClient"

 const QuestionApi={
    getAllQuestions:()=>{
        return axiosClient.get('/question')
    },
    addQuestion:(question)=>{
        return axiosClient.post('/question',question)  
    },
    addResponse: (response,id)=>{
        return axiosClient.post(`/question/${id}/response`,response)
    },
}
export default QuestionApi