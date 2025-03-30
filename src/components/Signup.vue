<template>
  <div class="center-all">
    <div class="block-form1">
      <form @submit.prevent="submitForm">
        <h1 class="text-form text-center">Contact</h1>
        <div class="form-group-c">
          <label for="name">Nom</label>
          <input
            type="text"
            id="name"
            v-model="form.name"
            placeholder="Votre nom"
            class="form-control"
            required
          />
        </div>
        <div class="form-group-c">
          <label for="email">Email</label>
          <input
            type="email"
            id="email"
            v-model="form.email"
            placeholder="Votre email"
            class="form-control"
            required
          />
        </div>
        <div class="form-group-c">
          <label for="message">Message</label>
          <textarea
            id="message"
            v-model="form.message"
            placeholder="Votre message"
            class="form-control"
            required
          ></textarea>
        </div>

        <div v-if="successMessage" class="message success text-center">
          {{ successMessage }}
        </div>

        <div class="form-group btn-group">
          <button type="submit" class="btn text-color2">Envoyer</button>
        </div>
      </form>
    </div>
  </div>
</template>

<script>
export default {
  name: "ContactPage",
  data() {
    return {
      form: {
        name: '',
        email: '',
        message: ''
      },
      successMessage: ''
    };
  },
  methods: {
    submitForm() {
      this.successMessage = "Message envoyé avec succès !";
      this.form.name = '';
      this.form.email = '';
      this.form.message = '';
    }
  }
};
</script>

<style scoped>
textarea.form-control {
  resize: vertical;
  min-height: 100px;
}
</style>