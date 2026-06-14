import axios from 'axios'

const API_URL = "https://bhnvetolcduwnqunjwro.supabase.co/rest/v1/notes"
const API_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJobnZldG9sY2R1d25xdW5qd3JvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODA4NTcxNzAsImV4cCI6MjA5NjQzMzE3MH0.yIlg7Q-_J9ACpExkqFTX6PLmdHL-M0Stmf4Bt3Rl4r8"

const headers = {
    apikey: API_KEY,
    Authorization: `Bearer ${API_KEY}`,
    "Content-Type": "application/json",
    "Prefer": "return=representation"
}

export const notesAPI = {
    async fetchNotes() {
        const response = await axios.get(API_URL, { headers })
        return response.data
    },

    async createNote(data) {
        const response = await axios.post(API_URL, data, { headers })
        return response.data
    },

    async deleteNote(id) {
        await axios.delete(`${API_URL}?id=eq.${id}`, { headers })
    }
}