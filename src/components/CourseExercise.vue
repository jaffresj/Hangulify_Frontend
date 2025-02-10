<template>
  <div class="course-exercise-container">
    <button @click="$router.go(-1)">Retour</button>
    
    <div v-if="loading" class="loading">
      Chargement de l'exercice...
    </div>
    
    <div v-else>
      <h1>{{ exercise.title }}</h1>
      <p>{{ exercise.description }}</p>
      
      <form @submit.prevent="submitExercise">
        <div 
          v-for="(question, index) in exercise.ExerciseQuestions" 
          :key="question.id" 
          class="question-item"
        >
          <p>{{ index + 1 }}. {{ question.question_text }}</p>
          
          <div v-if="question.question_type === 'text'">
            <input 
              v-model="answers[question.id]" 
              type="text" 
              placeholder="Votre réponse"
              :class="{ 'error-input': submitted && questionResults[question.id] === false }"
            />
          </div>
          
          <div v-else-if="question.question_type === 'multiple_choice'">
            <div v-for="option in parseOptions(question.options)" :key="option">
              <label>
                <input 
                  type="radio" 
                  :name="'question-' + question.id" 
                  :value="option" 
                  v-model="answers[question.id]"
                />
                {{ option }}
              </label>
            </div>
          </div>
          
          <div v-if="submitted && questionResults[question.id] === false" class="error-message">
            Votre réponse est incorrecte. Correction: {{ question.correct_answers.replace(/"/g, "") }}
          </div>
        </div>
        <button type="submit">Valider l'exercice</button>
      </form>
      
      <div v-if="submitted" class="result">
        <p>Votre score : {{ score }}%</p>
      </div>
    </div>
  </div>
</template>

<script>
import axios from "axios";

export default {
  data() {
    return {
      exercise: {
        id: null,
        title: "",
        description: "",
        ExerciseQuestions: []
      },
      answers: {}, 
      questionResults: {},
      submitted: false, 
      score: null,
      loading: false,
    };
  },
  methods: {
    async fetchExercise() {
      this.loading = true;
      try {
        const exerciseId = this.$route.params.id;
        const response = await axios.get(
          `${process.env.VUE_APP_API_URL}/student/exercises/${exerciseId}`,
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
          }
        );
        this.exercise = response.data.exercise;
      } catch (error) {
        console.error("Erreur lors de la récupération de l'exercice :", error.response?.data.error || error);
        window.alert("Erreur lors de la récupération de l'exercice.");
      } finally {
        this.loading = false;
      }
    },
    submitExercise() {
      const unanswered = this.exercise.ExerciseQuestions.some(question => {
        const answer = this.answers[question.id];
        return !answer || (typeof answer === "string" && answer.trim() === "");
      });
      
      if (unanswered) {
        window.alert("Veuillez répondre à toutes les questions avant de soumettre l'exercice.");
        return;
      }
      
      let correctCount = 0;
      this.questionResults = {};
      
      this.exercise.ExerciseQuestions.forEach(question => {
        let correctAnswer;
        try {
          correctAnswer = JSON.parse(question.correct_answers);
        } catch (e) {
          correctAnswer = question.correct_answers;
        }
        
        if (Array.isArray(correctAnswer)) {
          correctAnswer = correctAnswer[0];
        }
        
        const userAnswer = typeof this.answers[question.id] === "string" 
          ? this.answers[question.id].trim().toLowerCase() 
          : this.answers[question.id];
        const expected = typeof correctAnswer === "string" 
          ? correctAnswer.trim().toLowerCase() 
          : correctAnswer;
        
        if (userAnswer === expected) {
          this.questionResults[question.id] = true;
          correctCount++;
        } else {
          this.questionResults[question.id] = false;
        }
      });
      
      this.score = Math.round((correctCount / this.exercise.ExerciseQuestions.length) * 100);
      this.submitted = true;
    },
    parseOptions(options) {
      try {
        return options ? JSON.parse(options).map(opt => opt.trim()) : [];
      } catch (e) {
        return [];
      }
    },
  },
  mounted() {
    this.fetchExercise();
  },
};
</script>

<style scoped>
.course-exercise-container {
  padding: 20px;
}
.question-item {
  margin-bottom: 20px;
}
.error-message {
  color: red;
  font-size: 0.9em;
  margin-top: 5px;
}
.error-input {
  border-color: red;
}
.loading,
.result {
  margin-top: 20px;
  font-weight: bold;
}
</style>
