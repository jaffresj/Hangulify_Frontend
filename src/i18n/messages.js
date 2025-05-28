export default {
    en: {
        roomsList: {
          noRooms: "No discussions found.",
          unreadBadge: "{count} unread"
        },
        newRoom: {
          selectUserPlaceholder: "— Select a user —",
          startButton: "Start",
          error: "An error occurred. Please try again."
        },
        chat: {
          me: "Me",
          edited: "(edited)",
          yourMessage: "Your message…",
          attach: "📎",
          send: "Send",
          sending: "Sending…",
          read: "✓ Read",
          modify: "Modify",
          cancel: "Cancel",
        },
        chatModal: {
          createDiscussion: "Create discussion",
          myDiscussions: "My discussions",
          back: "Back",
          close: "Close"
        },
        // PatchNotes.vue
        patchNotes: {
          title: "Patch Notes",
          loading: "Loading...",
          back: "Back",
          releasedSection: "Released Updates",
          upcomingSection: "Upcoming Updates",
          releasedOn: "Released on",
          toggleComments: "Show/Hide Comments",
          status: {
            "future": "Future",
            "in-progress": "In Progress",
            "delayed": "Delayed",
            "released": "Released"
          },
          noPatchNotes: "No patch notes available at the moment.",
          until: "to"
        },
        // ProfesseurDashboard.vue
        dashboard: {
          loading: "Loading...",
          accessDenied: "You do not have access to this page.",
          professorDashboard: "Dashboard - Teacher",
          nav: {
            courses: "Courses",
            homeworks: "Homeworks",
            students: "Students"
          }
        },
        // homeworkManager.vue
        homeworkManager: {
          title: "Homework Management",
          loadingText: "Loading...",
          assignmentSection: {
            title: "Assign a New Homework",
            assignmentForm: {
              titlePlaceholder: "Homework title",
              descriptionPlaceholder: "Homework description",
              dueDatePlaceholder: "Due date",
              documentLabel: "Choose a document:",
              submitButton: "Assign Homework",
              due_date: "Due date",
            }
          },
          students: {
            label: "Students:",
            noStudents: "No students available.",
            loading: "Loading students..."
          },
          assignmentMessage: {
            success: "Homework assigned successfully",
            error: "Error assigning homework"
          },
          homeworkListSection: {
            title: "Assigned Homeworks List",
            searchPlaceholder: "Search...",
            tableHeaders: {
              title: "Title",
              description: "Description",
              dueDate: "Due Date",
              content: "Content",
              student: "Student",
              actions: "Actions"
            },
            downloadLink: "Download document",
            actionButtons: {
              edit: "Edit",
              delete: "Delete",
              viewSubmissions: "View submissions"
            },
            loading: "Loading homeworks..."
          },
          submissionSection: {
            title: "Submissions for Homework: {homeworkTitle}",
            tableHeaders: {
              student: "Student",
              file: "File",
              comment: "Comment",
              actions: "Actions"
            },
            noComment: "None",
            commentButton: "Add/Edit",
            closeButton: "Close"
          },
          editHomeworkSection: {
            title: "Edit Homework",
            editForm: {
              titlePlaceholder: "Homework title",
              descriptionPlaceholder: "Homework description",
              dueDatePlaceholder: "Due date",
              documentLabel: "Change document:",
              submitButton: "Save changes",
              cancelButton: "Cancel"
            }
          }
        },
        // courseManager.vue
        courseManager: {
          title: "Course Management",
          createCourseButton: "Create a new course",
          cancelButton: "Cancel",
          loadingText: "Loading...",
          createCourseForm: {
            title: "Create a Course",
            courseTitlePlaceholder: "Course title",
            courseDescriptionPlaceholder: "Description",
            infoText: "The course title and description are required.",
            publicLabel: "Public",
            sectionsTitle: "Course Sections",
            addSectionButton: "Add a Section",
            createButton: "Create"
          },
          section: {
            selectLabel: "Select section type",
            optionText: "Text",
            optionFile: "File",
            optionTitle: "Title",
            textPlaceholder: "Section content",
            fileUploadLabel: "View current file",
            titlePlaceholder: "Section title",
            moveUp: "↑",
            moveDown: "↓",
            removeSection: "Remove section",
            youtubePlaceholder: "YouTube video URL",
            optionYoutube: "YouTube Video",
          },
          courseList: {
            courseItem: {
              publicText: "This course is public.",
              privateText: "This course is private.",
              deleteButton: "Delete",
              editButton: "Edit"
            }
          },
          editCourseForm: {
            title: "Edit Course",
            courseTitlePlaceholder: "Course title",
            courseDescriptionPlaceholder: "Description",
            infoText: "The course title and description are required.",
            publicLabel: "Public",
            sectionsTitle: "Course Sections",
            addSectionButton: "Add a Section",
            updateButton: "Update",
            cancelButton: "Cancel"
          }
        },
        // About.vue
        aboutPage: {
          title: "About Us",
          line1: "Welcome to our online course platform!",
          line2: "We are delighted to welcome you and offer you an enriching learning experience.",
          line3: "Our goal is to make education accessible to everyone, wherever you are and at any time."
        },
        // Accessibilite.vue
        accessibility: {
          title: "Accessibility",
          intro: "We are committed to making our platform accessible to all users, regardless of their ability level or equipment.",
          principlesTitle: "Followed Principles",
          principle1: "Clear navigation with sufficient contrast for all content.",
          principle2: "Compatibility with screen readers and keyboard navigation.",
          principle3: "Structured content with appropriate semantic tags.",
          improvementsTitle: "Continuous Improvements",
          improvementsText: "We continuously work to improve accessibility. If you encounter an issue or would like to make a suggestion, you can write to us at"
        },
        // Accueil.vue
        homePage: {
          description: "Access enriching courses, manage your assignments, and interact with your teachers on our intuitive educational platform.",
          loading: "Loading...",
          welcomeTitle: "Welcome, {username}!",
          welcomeTitleSingle: "Welcome!",
          loggedInText: "You are logged in as {role}.",
          visitorTitle: "Welcome to our educational platform",
          visitorText: "Discover enriching courses, track your assignments, and connect with your teachers.",
          infoTitle: "What you can do here",
          infoListItem1: "📚 Access a library of courses organized by teachers",
          infoListItem2: "📝 Manage and submit your assignments online"
        },
        // AdminDashboard.vue
        // A faire plus tard
        // refaire la structure des tard au dessus
        terms: {
            title: "Terms of Use",
            introductionTitle: "1. Introduction",
            introductionText: "The use of our platform implies full and complete acceptance of these terms. If you do not accept them, please do not use our services.",
            serviceDescriptionTitle: "2. Service Description",
            serviceDescriptionText: "Our platform allows students and teachers to access courses, submit or grade assignments, and communicate securely.",
            codeOfConductTitle: "3. Code of Conduct",
            codeOfConductItem1: "Use the platform in compliance with French law.",
            codeOfConductItem2: "Do not disrupt the operation of the service (spam, intrusion, etc.).",
            codeOfConductItem3: "Respect other users (no offensive language).",
            userAccountsTitle: "4. User Accounts",
            userAccountsText: "Accounts are personal. You are responsible for the security of your credentials. In case of suspected fraudulent use, please contact us promptly.",
            accountSuspensionTitle: "5. Account Suspension",
            accountSuspensionText: "In case of rule violations, we reserve the right to suspend or terminate your access to the platform."
        },
        cookies: {
          title: "Cookie Policy",
          intro: "Our website uses cookies solely to ensure the proper functioning of our services.",
          whatIsCookieTitle: "What is a cookie?",
          whatIsCookieText: "A cookie is a small file stored on your device when you visit our website. It does not allow us to directly identify you, but it facilitates your navigation.",
          cookiesUsedTitle: "Cookies used",
          functionalCookie: "Functional cookies: necessary for the website to function.",
          audienceCookie: "Audience measurement cookies: anonymous, to understand website usage.",
          cookieManagementTitle: "Cookie management",
          cookieManagementText: "You can disable cookies via your browser settings. Note that this may affect certain features of the website."
        },
        courseDetails: {
          back: "Back",
          professor: "Professor:",
          courseContent: "Course Content",
          noSection: "No sections available."
        },
        courseList: {
          title: "Course List",
          searchPlaceholder: "Search for a course by title or professor...",
          professor: "Professor:",
          noCourses: "No courses available."
        },
        deleteAccountPage: {
          title: "Account Deletion",
          instruction: "To delete your account, please type \"ACCOUNT DELETION\" in the field below.",
          inputPlaceholder: "Enter ACCOUNT DELETION",
          deleteButton: "Delete my account",
          cancelButton: "Cancel",
          successMessage: "Your account has been successfully deleted.",
          errorMessage: "An error occurred while deleting the account.",
          confirmationValue: "ACCOUNT DELETION"
        },
        footer: {
          legalNotice: "Legal Notice",
          termsOfUse: "Terms of Use",
          privacyPolicy: "Privacy Policy",
          accessibility: "Accessibility",
          cookies: "Cookies"
        },
        forgotPasswordPage: {
          title: "Forgot Password",
          emailLabel: "Email",
          emailPlaceholder: "Enter your email address",
          infoText: "Enter your email, and we will send you a link to reset your password.",
          loadingText: "Loading...",
          sendButton: "Send",
          backToLogin: "Back to login"
        },
        header: {
          siteLogoAlt: "Site logo",
          about: "About",
          courseList: "Course List",
          teacherDashboard: "Dashboard",
          studentHomeworkList: "Homework List",
          adminDashboard: "Dashboard",
          login: "Login",
          signup: "Signup",
          profile: "Profile",
          logout: "Logout"
        },
        loginPage: {
          title: "Login",
          emailLabel: "Email",
          emailPlaceholder: "Enter your email address",
          passwordLabel: "Password",
          passwordPlaceholder: "Enter your password",
          loadingText: "Loading...",
          loginButton: "Log in",
          signupButton: "Create an account",
          forgotPassword: "Forgot Password",
          twofaCodeLabel: "Two-Factor Authentication Code",
          twofaCodePlaceholder: "Enter your 2FA code",
          twofaEmailSent: "A verification code has been sent to your email.",
          verifytwofaButton: "Verify 2FA",
        },
        maintenance: {
          title: "🚧 Page Under Maintenance",
          message: "The page is temporarily unavailable. Please check back later."
        },
        legalNotice: {
          title: "Legal Notice",
          publisherTitle: "Site Publisher",
          publisherText: "This site is published by an individual under the pseudonym “Juju”.\nContact:",
          hostingTitle: "Hosting",
          hostingText: "The site is hosted by OVH SAS, Strasbourg, France.\nWebsite:",
          privacyTitle: "Privacy",
          privacyText: "The publisher is not required to publicly disclose their identity, but their contact information is provided to the hosting provider and relevant authorities in case of legal request."
        },
        error404: {
          title: "404",
          message: "Oops! The page you are looking for does not exist.",
          backHome: "Back to home"
        },
        privacyPolicy: {
          title: "Privacy Policy",
          dataCollectedTitle: "1. Data Collected",
          dataCollectedText: "When creating an account, we collect your name, email, role (student/teacher), and IP address to ensure the proper functioning of the service.",
          dataUsageTitle: "2. Data Usage",
          dataUsageText: "This data is used solely for account management, authentication, and communication with you. No data is sold or shared with third parties.",
          retentionTitle: "3. Data Retention",
          retentionText: "Your data is retained as long as your account is active. You may request its deletion at any time.",
          securityTitle: "4. Security",
          securityText: "We implement security measures to protect your data (encrypted passwords, secure connections).",
          rightsTitle: "5. Your Rights",
          rightsText: "In accordance with the law, you can access your data, correct it, or request its deletion by contacting us at: "
        },
        profilePage: {
          title: "User Profile",
          personalInfo: "Personal Information",
          usernameLabel: "Username",
          emailLabel: "Email",
          updateUsernameButton: "Update Username",
          updating: "Updating...",
          changePassword: "Change Password",
          oldPasswordLabel: "Old Password",
          newPasswordLabel: "New Password",
          oldPasswordPlaceholder: "Enter your old password",
          newPasswordPlaceholder: "Enter your new password",
          updatePasswordButton: "Update Password",
          accountDeletion: "Account Deletion",
          deleteAccountButton: "Delete Account",
          twofaSettings: "Two-Factor Authentication Settings",
          twofaMethodLabel: "Two-Factor Authentication Method",
          errortwofa: "An error occurred while updating the two-factor authentication settings.",
          oktwofa: "Two-Factor Authentication settings updated successfully.",
          twofaNone: "None",
          twofaEmail: "Email",
          twofaOtp: "Authenticator App",
          saving: "Saving...",
          save2faButton: "Save Two-Factor Settings",
          generatingQr: "Generating QR code...",
          getQrCodeButton: "Get QR Code",
          scanQrInstruction: "Scan the QR code with your authenticator app to set up two-factor authentication.",
        },
        resetPasswordPage: {
          title: "Reset Password",
          newPasswordLabel: "New Password",
          newPasswordPlaceholder: "Enter your new password",
          loadingText: "Loading...",
          resetButton: "Reset",
          backToLogin: "Back to login page"
        },
        restrictedAccess: {
          title: "Restricted Access",
          message: "You do not have the necessary permissions to access this page.",
          button: "Go to Login"
        },
        signupPage: {
          title: "Create an Account",
          emailLabel: "Email",
          emailPlaceholder: "Enter your email address",
          emailInfo: "Two accounts cannot be created with the same email address.",
          usernameLabel: "Username",
          usernamePlaceholder: "Choose a username",
          passwordLabel: "Password",
          passwordPlaceholder: "Create a password",
          roleLabel: "Role",
          roleDefault: "Choose a role",
          roleStudent: "Student",
          roleTeacher: "Teacher",
          signupButton: "Sign Up",
          loadingText: "Loading...",
          alreadyHaveAccount: "Already have an account? Log in"
        },
        studentHomeworks: {
          title: "My Assigned Homeworks",
          loading: "Loading homeworks...",
          noHomework: "No homework assigned at the moment.",
          dueDateLabel: "Due Date:",
          submitButton: "Submit"
        },
        studentManager: {
          title: "Student Management",
          searchPlaceholder: "Search for a student...",
          deleteButton: "Delete",
          addStudentTitle: "Add a Student",
          newStudentPlaceholder: "Student's email",
          inviteButton: "Invite",
          loadingText: "Loading...",
        },
        studentSubmitHomework: {
          title: "Submit Homework",
          loading: "Loading...",
          pastDue: "The submission deadline has passed. You can no longer submit the homework.",
          dueDateLabel: "Due Date:",
          downloadLink: "Download homework file",
          uploadInstruction: "This is a document homework. Please upload your document:",
          submitButton: "Submit Document",
          backToList: "Back to homework list",
          alreadySubmitted: "You have already submitted this homework.",
        },
        accountVerification: {
          title: "Account Verification",
          verifying: "Verifying...",
          backToLogin: "Back to Login"
        },
    },
    fr: { 
        roomsList: {
          noRooms: "Aucune discussion trouvée.",
          unreadBadge: "{count} non lues"
        },
        newRoom: {
          selectUserPlaceholder: "— Choisir un utilisateur —",
          startButton: "Démarrer",
          error: "Une erreur est survenue. Veuillez réessayer."
        },
        chat: {
          me: "Moi",
          edited: "(modifié)",
          yourMessage: "Votre message…",
          attach: "📎",
          send: "Envoyer",
          sending: "Envoi…",
          read: "✓ Lu",
          modify: "Modifier",
          cancel: "Annuler",
        },
        chatModal: {
          createDiscussion: "Créer une discussion",
          myDiscussions: "Mes discussions",
          back: "Retour",
          close: "Fermer"
        },
        // PatchNotes.vue
        patchNotes: {
          title: "Patch Notes",
          loading: "Chargement en cours...",
          back: "Retour",
          releasedSection: "Mises à jour publiées",
          upcomingSection: "Mises à jour à venir",
          releasedOn: "Publié le",
          toggleComments: "Afficher/Masquer commentaires",
          status: {
            "future": "Futur",
            "in-progress": "En cours",
            "delayed": "Retardé",
            "released": "Publié"
          },
          noPatchNotes: "Aucune mise à jour disponible pour le moment.",
          until: "à"
        },
        // ProfesseurDashboard.vue
        dashboard: {
          loading: "Chargement en cours...",
          accessDenied: "Vous n'avez pas accès à cette page.",
          professorDashboard: "Tableau de bord - Professeur",
          nav: {
            courses: "Cours",
            homeworks: "Travaux Maison",
            students: "Étudiants"
          }
        },
        // homeworkManager.vue
        homeworkManager: {
          title: "Gestion des travaux maison",
          loadingText: "Chargement...",
          assignmentSection: {
            title: "Assigner un nouveau devoir",
            assignmentForm: {
              titlePlaceholder: "Titre du devoir",
              descriptionPlaceholder: "Description du devoir",
              dueDatePlaceholder: "Date limite",
              documentLabel: "Choisir un document :",
              submitButton: "Assigner le devoir",
              due_date: "Date limite",
            }
          },
          students: {
            label: "Étudiants :",
            noStudents: "Aucun étudiant disponible.",
            loading: "Chargement des étudiants..."
          },
          assignmentMessage: {
            success: "Devoir assigné avec succès",
            error: "Erreur lors de l'assignation du devoir"
          },
          homeworkListSection: {
            title: "Liste des devoirs assignés",
            searchPlaceholder: "Rechercher...",
            tableHeaders: {
              title: "Titre",
              description: "Description",
              dueDate: "Date limite",
              content: "Contenu",
              student: "Étudiant",
              actions: "Actions"
            },
            downloadLink: "Télécharger le document",
            actionButtons: {
              edit: "Modifier",
              delete: "Supprimer",
              viewSubmissions: "Voir les rendus"
            },
            loading: "Chargement des devoirs..."
          },
          submissionSection: {
            title: "Rendus pour le devoir : {homeworkTitle}",
            tableHeaders: {
              student: "Étudiant",
              file: "Fichier",
              comment: "Commentaire",
              actions: "Actions"
            },
            noComment: "Aucun",
            commentButton: "Ajouter/Modifier",
            closeButton: "Fermer"
          },
          editHomeworkSection: {
            title: "Modifier le devoir",
            editForm: {
              titlePlaceholder: "Titre du devoir",
              descriptionPlaceholder: "Description du devoir",
              dueDatePlaceholder: "Date limite",
              documentLabel: "Modifier le document :",
              submitButton: "Enregistrer les modifications",
              cancelButton: "Annuler"
            }
          }
        },  
      // courseManager.vue
      courseManager: {
        title: "Gestion des cours",
        createCourseButton: "Créer un nouveau cours",
        cancelButton: "Annuler",
        loadingText: "Chargement...",
        createCourseForm: {
          title: "Créer un cours",
          courseTitlePlaceholder: "Titre du cours",
          courseDescriptionPlaceholder: "Description",
          infoText: "Le titre et la description du cours sont obligatoires.",
          publicLabel: "Public",
          sectionsTitle: "Sections du cours",
          addSectionButton: "Ajouter une section",
          createButton: "Créer"
        },
        section: {
          selectLabel: "Sélectionnez le type de section",
          optionText: "Texte",
          optionFile: "Fichier",
          optionTitle: "Titre",
          textPlaceholder: "Contenu de la section",
          fileUploadLabel: "Voir le fichier actuel",
          titlePlaceholder: "Titre de la section",
          moveUp: "↑",
          moveDown: "↓",
          removeSection: "Supprimer la section",
          youtubePlaceholder: "URL de la vidéo YouTube",
          optionYoutube: "Vidéo YouTube",
        },
        courseList: {
          courseItem: {
            publicText: "Ce cours est public.",
            privateText: "Ce cours est privé.",
            deleteButton: "Supprimer",
            editButton: "Modifier"
          }
        },
        editCourseForm: {
          title: "Modifier le cours",
          courseTitlePlaceholder: "Titre du cours",
          courseDescriptionPlaceholder: "Description",
          infoText: "Le titre et la description du cours sont obligatoires.",
          publicLabel: "Public",
          sectionsTitle: "Sections du cours",
          addSectionButton: "Ajouter une section",
          updateButton: "Mettre à jour",
          cancelButton: "Annuler"
        }
      },  
      // About.vue
      aboutPage: {
        title: "À propos",
        line1: "Bienvenue sur notre plateforme de cours en ligne !",
        line2: "Nous sommes ravis de vous accueillir et de vous offrir une expérience d'apprentissage enrichissante.",
        line3: "Notre objectif est de rendre l'éducation accessible à tous, où que vous soyez et à tout moment."
      },
      // Accessibilite.vue
      accessibility: {
        title: "Accessibilité",
        intro: "Nous nous engageons à rendre notre plateforme accessible à tous les utilisateurs, quel que soit leur niveau de capacité ou leur équipement.",
        principlesTitle: "Principes suivis",
        principle1: "Navigation claire avec un contraste suffisant pour tous les contenus.",
        principle2: "Compatibilité avec les lecteurs d'écran et la navigation au clavier.",
        principle3: "Contenus structurés avec des balises sémantiques appropriées.",
        improvementsTitle: "Améliorations continues",
        improvementsText: "Nous travaillons continuellement pour améliorer l'accessibilité. Si vous rencontrez un problème ou souhaitez nous faire une suggestion, vous pouvez nous écrire à"
      },
      // Accueil.vue
      homePage: {
        description: "Accédez à des cours enrichissants, gérez vos devoirs et échangez avec vos enseignants sur notre plateforme éducative intuitive.",
        loading: "Chargement...",
        welcomeTitle: "Bienvenue, {username} !",
        welcomeTitleSingle: "Bienvenue !",
        loggedInText: "Vous êtes connecté en tant que {role}.",
        visitorTitle: "Bienvenue sur notre plateforme éducative",
        visitorText: "Découvrez des cours enrichissants, suivez vos devoirs et connectez-vous avec vos enseignants.",
        infoTitle: "Ce que vous pouvez faire ici",
        infoListItem1: "📚 Accédez à une bibliothèque de cours organisée par des professeurs",
        infoListItem2: "📝 Gérez et soumettez vos devoirs en ligne"
      },
      // Terms (Conditions d'utilisation)
      terms: {
        title: "Conditions d'utilisation",
        introductionTitle: "1. Introduction",
        introductionText: "L'utilisation de notre plateforme implique l'acceptation complète de ces conditions. Si vous ne les acceptez pas, merci de ne pas utiliser nos services.",
        serviceDescriptionTitle: "2. Description du service",
        serviceDescriptionText: "Notre plateforme permet aux étudiants et aux enseignants d'accéder à des cours, de déposer ou de corriger des devoirs et de communiquer en toute sécurité.",
        codeOfConductTitle: "3. Code de conduite",
        codeOfConductItem1: "Utilisez la plateforme dans le respect de la législation française.",
        codeOfConductItem2: "Ne perturbez pas le fonctionnement du service (spam, intrusion, etc.).",
        codeOfConductItem3: "Respectez les autres utilisateurs (pas de propos offensants).",
        userAccountsTitle: "4. Comptes utilisateurs",
        userAccountsText: "Les comptes sont personnels. Vous êtes responsable de la sécurité de vos identifiants. En cas d'utilisation frauduleuse suspectée, veuillez nous contacter rapidement.",
        accountSuspensionTitle: "5. Suspension de compte",
        accountSuspensionText: "En cas de non-respect des règles, nous nous réservons le droit de suspendre ou de supprimer votre accès à la plateforme."
      },
      // Cookies
      cookies: {
        title: "Politique de cookies",
        intro: "Notre site utilise des cookies uniquement pour assurer le bon fonctionnement de nos services.",
        whatIsCookieTitle: "Qu'est-ce qu'un cookie ?",
        whatIsCookieText: "Un cookie est un petit fichier stocké sur votre appareil lors de votre visite sur notre site. Il ne permet pas de vous identifier directement, mais il facilite votre navigation.",
        cookiesUsedTitle: "Cookies utilisés",
        functionalCookie: "Cookies fonctionnels : nécessaires au fonctionnement du site.",
        audienceCookie: "Cookies de mesure d'audience : anonymes, pour comprendre l'usage du site.",
        cookieManagementTitle: "Gestion des cookies",
        cookieManagementText: "Vous pouvez désactiver les cookies via les paramètres de votre navigateur. Notez que cela peut affecter certaines fonctionnalités du site."
      },
      // Course Details
      courseDetails: {
        back: "Retour",
        professor: "Professeur :",
        courseContent: "Contenu du cours",
        noSection: "Aucune section disponible."
      },
      // Course List
      courseList: {
        title: "Liste des cours",
        searchPlaceholder: "Rechercher un cours par titre ou par professeur...",
        professor: "Professeur :",
        noCourses: "Aucun cours disponible."
      },
      // Delete Account Page
      deleteAccountPage: {
        title: "Suppression de compte",
        instruction: "Pour supprimer votre compte, veuillez taper \"SUPPRESSION COMPTE\" dans le champ ci-dessous.",
        inputPlaceholder: "Entrez SUPPRESSION COMPTE",
        deleteButton: "Supprimer mon compte",
        cancelButton: "Annuler",
        successMessage: "Votre compte a été supprimé avec succès.",
        errorMessage: "Une erreur est survenue lors de la suppression du compte.",
        confirmationValue: "SUPPRESSION COMPTE"
      },
      // Footer
      footer: {
        legalNotice: "Mentions légales",
        termsOfUse: "Conditions d'utilisation",
        privacyPolicy: "Politique de confidentialité",
        accessibility: "Accessibilité",
        cookies: "Cookies"
      },
      // Forgot Password Page
      forgotPasswordPage: {
        title: "Mot de passe oublié",
        emailLabel: "Email",
        emailPlaceholder: "Entrez votre adresse email",
        infoText: "Entrez votre email et nous vous enverrons un lien pour réinitialiser votre mot de passe.",
        loadingText: "Chargement...",
        sendButton: "Envoyer",
        backToLogin: "Retour à la connexion"
      },
      // Header
      header: {
        siteLogoAlt: "Logo du site",
        about: "À propos",
        courseList: "Liste des cours",
        teacherDashboard: "Tableau de bord",
        studentHomeworkList: "Liste des devoirs",
        adminDashboard: "Tableau de bord",
        login: "Connexion",
        signup: "S'inscrire",
        profile: "Profil",
        logout: "Déconnexion"
      },
      // Login Page
      loginPage: {
        title: "Connexion",
        emailLabel: "Email",
        emailPlaceholder: "Entrez votre adresse email",
        passwordLabel: "Mot de passe",
        passwordPlaceholder: "Entrez votre mot de passe",
        loadingText: "Chargement...",
        loginButton: "Se connecter",
        signupButton: "Créer un compte",
        forgotPassword: "Mot de passe oublié",
        twofaCodeLabel: "Code d'authentification à deux facteurs",
        twofaCodePlaceholder: "Entrez votre code 2FA",
        twofaEmailSent: "Un code de vérification a été envoyé à votre email.",
        verifytwofaButton: "Vérifier 2FA",
      },
      // Maintenance
      maintenance: {
        title: "🚧 Page en maintenance",
        message: "La page est momentanément indisponible. Merci de revenir plus tard."
      },
      // Legal Notice
      legalNotice: {
        title: "Mentions légales",
        publisherTitle: "Éditeur du site",
        publisherText: "Ce site est édité par un particulier sous le pseudonyme “Juju”.\nContact :",
        hostingTitle: "Hébergement",
        hostingText: "Le site est hébergé par OVH SAS, Strasbourg, France.\nSite web :",
        privacyTitle: "Confidentialité",
        privacyText: "L'éditeur n'est pas tenu de publier son identité publiquement, mais ses coordonnées sont communiquées à l'hébergeur et aux autorités compétentes en cas de demande légale."
      },
      // 404 Error Page
      error404: {
        title: "404",
        message: "Oups ! La page que vous cherchez n'existe pas.",
        backHome: "Retour à l'accueil"
      },
      // Privacy Policy
      privacyPolicy: {
        title: "Politique de confidentialité",
        dataCollectedTitle: "1. Données collectées",
        dataCollectedText: "Lors de la création de compte, nous collectons votre nom, email, rôle (étudiant/professeur) et adresse IP pour assurer le bon fonctionnement du service.",
        dataUsageTitle: "2. Utilisation des données",
        dataUsageText: "Ces données sont utilisées uniquement pour la gestion des comptes, l'authentification et la communication avec vous. Aucune donnée n'est vendue ou transmise à des tiers.",
        retentionTitle: "3. Conservation",
        retentionText: "Vos données sont conservées tant que votre compte est actif. Vous pouvez demander leur suppression à tout moment.",
        securityTitle: "4. Sécurité",
        securityText: "Nous appliquons des mesures de sécurité pour protéger vos données (mot de passe chiffré, connexions sécurisées).",
        rightsTitle: "5. Vos droits",
        rightsText: "Conformément à la loi, vous pouvez accéder à vos données, les corriger ou demander leur suppression en nous contactant à : "
      },
      // Profile Page
      profilePage: {
        title: "Profil Utilisateur",
        personalInfo: "Informations personnelles",
        usernameLabel: "Nom d'utilisateur",
        emailLabel: "Email",
        updateUsernameButton: "Mettre à jour le nom d'utilisateur",
        updating: "Mise à jour...",
        changePassword: "Changer le mot de passe",
        oldPasswordLabel: "Ancien mot de passe",
        newPasswordLabel: "Nouveau mot de passe",
        oldPasswordPlaceholder: "Entrez votre ancien mot de passe",
        newPasswordPlaceholder: "Entrez votre nouveau mot de passe",
        updatePasswordButton: "Mettre à jour le mot de passe",
        accountDeletion: "Suppression de compte",
        deleteAccountButton: "Supprimer le compte",
        twofaSettings: "Paramètres d'authentification à deux facteurs",
        twofaMethodLabel: "Méthode d'authentification à deux facteurs",
        errortwofa: "Une erreur est survenue lors de la mise à jour des paramètres d'authentification à deux facteurs.",
        oktwofa: "Paramètres d'authentification à deux facteurs mis à jour avec succès.",
        twofaNone: "Aucun",
        twofaEmail: "Email",
        twofaOtp: "Application d'authentification",
        saving: "Enregistrement...",
        save2faButton: "Enregistrer les paramètres d'authentification à deux facteurs",
        generatingQr: "Génération du QR code...",
        getQrCodeButton: "Obtenir le QR code",
        scanQrInstruction: "Scannez le QR code avec votre application d'authentification pour configurer l'authentification à deux facteurs."
      },
      // Reset Password Page
      resetPasswordPage: {
        title: "Réinitialiser le mot de passe",
        newPasswordLabel: "Nouveau mot de passe",
        newPasswordPlaceholder: "Entrez votre nouveau mot de passe",
        loadingText: "Chargement...",
        resetButton: "Réinitialiser",
        backToLogin: "Retour à la page de connexion"
      },
      // Restricted Access
      restrictedAccess: {
        title: "Accès restreint",
        message: "Vous n'avez pas les permissions nécessaires pour accéder à cette page.",
        button: "Aller à la connexion"
      },
      // Signup Page
      signupPage: {
        title: "Créer un compte",
        emailLabel: "Email",
        emailPlaceholder: "Entrez votre adresse email",
        emailInfo: "Deux comptes ne peuvent pas être créés avec la même adresse email.",
        usernameLabel: "Nom d'utilisateur",
        usernamePlaceholder: "Choisissez un nom d'utilisateur",
        passwordLabel: "Mot de passe",
        passwordPlaceholder: "Créez un mot de passe",
        roleLabel: "Rôle",
        roleDefault: "Choisissez un rôle",
        roleStudent: "Étudiant",
        roleTeacher: "Professeur",
        signupButton: "S'inscrire",
        loadingText: "Chargement...",
        alreadyHaveAccount: "Vous avez déjà un compte ? Connectez-vous"
      },
      // Student Homeworks
      studentHomeworks: {
        title: "Mes devoirs assignés",
        loading: "Chargement des devoirs...",
        noHomework: "Aucun devoir assigné pour le moment.",
        dueDateLabel: "Date limite :",
        submitButton: "Soumettre"
      },
      // Student Manager
      studentManager: {
        title: "Gestion des étudiants",
        searchPlaceholder: "Rechercher un étudiant...",
        deleteButton: "Supprimer",
        addStudentTitle: "Ajouter un étudiant",
        newStudentPlaceholder: "Email de l'étudiant",
        inviteButton: "Inviter",
        loadingText: "Chargement...",
      },
      // Student Submit Homework
      studentSubmitHomework: {
        title: "Rendre le devoir",
        loading: "Chargement...",
        pastDue: "La date limite de rendu est dépassée. Vous ne pouvez plus rendre le devoir.",
        dueDateLabel: "Date limite :",
        downloadLink: "Télécharger le fichier du devoir",
        uploadInstruction: "Ceci est un devoir document. Veuillez uploader votre document :",
        submitButton: "Soumettre le document",
        backToList: "Retour à la liste des devoirs",
        alreadySubmitted: "Vous avez déjà rendu ce devoir.",
      },
      // Account Verification
      accountVerification: {
        title: "Vérification du compte",
        verifying: "Vérification en cours...",
        backToLogin: "Retour à la connexion"
      }
    },
    kr: { 
      roomsList: {
        noRooms: "대화를 찾을 수 없습니다.",
        unreadBadge: "{count}개 읽지 않음"
      },
      newRoom: {
        selectUserPlaceholder: "— 사용자 선택 —",
        startButton: "시작",
        error: "오류가 발생했습니다. 다시 시도하세요."
      },
      chat: {
        me: "나",
        edited: "(수정됨)",
        yourMessage: "메시지를 입력하세요…",
        attach: "📎",
        send: "보내기",
        sending: "전송 중…",
        read: "✓ 읽음",
        modify: "수정하기",
        cancel: "취소하기",
      },
      chatModal: {
        createDiscussion: "대화 만들기",
        myDiscussions: "내 대화",
        back: "뒤로",
        close: "닫기"
      },
      // PatchNotes.vue
      patchNotes: {
        title: "패치 노트",
        loading: "로딩 중...",
        back: "뒤로",
        releasedSection: "배포된 업데이트",
        upcomingSection: "예정된 업데이트",
        releasedOn: "배포일",
        toggleComments: "댓글 보기/숨기기",
        status: {
          "future": "미래",
          "in-progress": "진행 중",
          "delayed": "지연됨",
          "released": "배포됨"
        },
        noPatchNotes: "현재 이용 가능한 패치 노트가 없습니다.",
        until: "까지"
      },
      // ProfesseurDashboard.vue
      dashboard: {
        loading: "로딩 중...",
        accessDenied: "이 페이지에 접근할 수 없습니다.",
        professorDashboard: "대시보드 - 교사",
        nav: {
          courses: "강의",
          homeworks: "과제",
          students: "학생"
        }
      },
      // homeworkManager.vue
      homeworkManager: {
        title: "과제 관리",
        loadingText: "로딩 중...",
        assignmentSection: {
          title: "새 과제 할당",
          assignmentForm: {
            titlePlaceholder: "과제 제목",
            descriptionPlaceholder: "과제 설명",
            dueDatePlaceholder: "마감일",
            documentLabel: "문서 선택:",
            submitButton: "과제 할당",
            due_date: "마감일",
          }
        },
        students: {
          label: "학생 :",
          noStudents: "사용 가능한 학생이 없습니다.",
          loading: "학생 로딩 중..."
        },
        assignmentMessage: {
          success: "과제가 성공적으로 할당되었습니다",
          error: "과제 할당 중 오류가 발생했습니다"
        },
        homeworkListSection: {
          title: "할당된 과제 목록",
          searchPlaceholder: "검색...",
          tableHeaders: {
            title: "제목",
            description: "설명",
            dueDate: "마감일",
            content: "내용",
            student: "학생",
            actions: "작업"
          },
          downloadLink: "문서 다운로드",
          actionButtons: {
            edit: "수정",
            delete: "삭제",
            viewSubmissions: "제출물 보기"
          },
          loading: "과제 로딩 중..."
        },
        submissionSection: {
          title: "과제 제출물 : {homeworkTitle}",
          tableHeaders: {
            student: "학생",
            file: "파일",
            comment: "댓글",
            actions: "작업"
          },
          noComment: "없음",
          commentButton: "추가/수정",
          closeButton: "닫기"
        },
        editHomeworkSection: {
          title: "과제 수정",
          editForm: {
            titlePlaceholder: "과제 제목",
            descriptionPlaceholder: "과제 설명",
            dueDatePlaceholder: "마감일",
            documentLabel: "문서 수정:",
            submitButton: "수정 사항 저장",
            cancelButton: "취소"
          }
        }
      },
      // courseManager.vue
      courseManager: {
        title: "코스 관리",
        createCourseButton: "새 코스 생성",
        cancelButton: "취소",
        loadingText: "로딩 중...",
        createCourseForm: {
          title: "코스 생성",
          courseTitlePlaceholder: "코스 제목",
          courseDescriptionPlaceholder: "설명",
          infoText: "코스 제목과 설명은 필수입니다.",
          publicLabel: "공개",
          sectionsTitle: "코스 섹션",
          addSectionButton: "섹션 추가",
          createButton: "생성"
        },
        section: {
          selectLabel: "섹션 유형 선택",
          optionText: "텍스트",
          optionFile: "파일",
          optionTitle: "제목",
          textPlaceholder: "섹션 내용",
          fileUploadLabel: "현재 파일 보기",
          titlePlaceholder: "섹션 제목",
          moveUp: "↑",
          moveDown: "↓",
          removeSection: "섹션 삭제",
          youtubePlaceholder: "YouTube 링크",
          optionYoutube: "YouTube 비디오",
        },
        courseList: {
          courseItem: {
            publicText: "이 코스는 공개되어 있습니다.",
            privateText: "이 코스는 비공개입니다.",
            deleteButton: "삭제",
            editButton: "수정"
          }
        },
        editCourseForm: {
          title: "코스 수정",
          courseTitlePlaceholder: "코스 제목",
          courseDescriptionPlaceholder: "설명",
          infoText: "코스 제목과 설명은 필수입니다.",
          publicLabel: "공개",
          sectionsTitle: "코스 섹션",
          addSectionButton: "섹션 추가",
          updateButton: "업데이트",
          cancelButton: "취소"
        }
      },
      // About.vue
      aboutPage: {
        title: "회사 소개",
        line1: "저희 온라인 강의 플랫폼에 오신 것을 환영합니다!",
        line2: "여러분을 환영하며 풍부한 학습 경험을 제공하게 되어 기쁩니다.",
        line3: "저희의 목표는 언제 어디서나 모든 사람이 교육에 접근할 수 있도록 하는 것입니다."
      },
      // Accessibilite.vue
      accessibility: {
        title: "접근성",
        intro: "저희는 사용자들의 능력이나 사용 장비에 상관없이 모든 사용자가 플랫폼에 접근할 수 있도록 최선을 다하고 있습니다.",
        principlesTitle: "준수 원칙",
        principle1: "모든 콘텐츠에 대해 충분한 대비를 갖춘 명확한 내비게이션.",
        principle2: "스크린 리더 및 키보드 내비게이션과의 호환성.",
        principle3: "적절한 시맨틱 태그를 사용한 구조화된 콘텐츠.",
        improvementsTitle: "지속적인 개선",
        improvementsText: "저희는 접근성을 개선하기 위해 지속적으로 노력하고 있습니다. 문제가 발생하거나 제안이 있으시면"
      },
      // Accueil.vue
      homePage: {
        description: "풍부한 강의를 접하고, 과제를 관리하며, 선생님과 소통할 수 있는 직관적인 교육 플랫폼입니다.",
        loading: "로딩 중...",
        welcomeTitle: "환영합니다, {username}님!",
        welcomeTitleSingle: "환영합니다!",
        loggedInText: "{role}로 로그인 되어 있습니다.",
        visitorTitle: "저희 교육 플랫폼에 오신 것을 환영합니다",
        visitorText: "풍부한 강의를 발견하고, 과제를 관리하며, 선생님과 소통해 보세요.",
        infoTitle: "이곳에서 할 수 있는 것",
        infoListItem1: "📚 선생님들이 구성한 강의 라이브러리 접근",
        infoListItem2: "📝 과제를 온라인으로 관리 및 제출"
      },
      // Terms (이용 약관)
      terms: {
        title: "이용 약관",
        introductionTitle: "1. 서론",
        introductionText: "저희 플랫폼을 사용함으로써 본 약관에 완전히 동의하는 것으로 간주됩니다. 동의하지 않으시면 서비스를 이용하지 마십시오.",
        serviceDescriptionTitle: "2. 서비스 설명",
        serviceDescriptionText: "저희 플랫폼은 학생과 교사가 강의를 듣고, 과제를 제출하거나 채점하며, 안전하게 소통할 수 있도록 합니다.",
        codeOfConductTitle: "3. 행동 강령",
        codeOfConductItem1: "프랑스 법규를 준수하여 플랫폼을 사용하십시오.",
        codeOfConductItem2: "서비스 운영을 방해하지 마십시오(스팸, 침입 등).",
        codeOfConductItem3: "다른 사용자를 존중하십시오(모욕적인 언행 금지).",
        userAccountsTitle: "4. 사용자 계정",
        userAccountsText: "계정은 개인용이며, 로그인 정보 보안은 본인 책임입니다. 부정 사용이 의심될 경우 즉시 연락해 주십시오.",
        accountSuspensionTitle: "5. 계정 정지",
        accountSuspensionText: "규칙 위반 시, 저희는 귀하의 플랫폼 접근을 정지하거나 종료할 권리가 있습니다."
      },
      // Cookies
      cookies: {
        title: "쿠키 정책",
        intro: "저희 웹사이트는 서비스의 원활한 운영을 위해서만 쿠키를 사용합니다.",
        whatIsCookieTitle: "쿠키란 무엇인가요?",
        whatIsCookieText: "쿠키는 귀하가 저희 웹사이트를 방문할 때 귀하의 기기에 저장되는 작은 파일입니다. 쿠키는 귀하를 직접 식별하지 않지만, 내비게이션을 용이하게 합니다.",
        cookiesUsedTitle: "사용된 쿠키",
        functionalCookie: "기능적 쿠키: 웹사이트 운영에 필수적입니다.",
        audienceCookie: "사용량 측정 쿠키: 익명으로 웹사이트 사용을 이해하기 위해 사용됩니다.",
        cookieManagementTitle: "쿠키 관리",
        cookieManagementText: "브라우저 설정을 통해 쿠키를 비활성화할 수 있습니다. 단, 일부 기능에 영향을 줄 수 있습니다."
      },
      // Course Details
      courseDetails: {
        back: "뒤로",
        professor: "교수님:",
        courseContent: "강의 내용",
        noSection: "사용 가능한 섹션이 없습니다."
      },
      // Course List
      courseList: {
        title: "강의 목록",
        searchPlaceholder: "강의 제목 또는 교수님으로 검색...",
        professor: "교수님:",
        noCourses: "사용 가능한 강의가 없습니다."
      },
      // Delete Account Page
      deleteAccountPage: {
        title: "계정 삭제",
        instruction: "계정을 삭제하려면 아래 입력란에 \"ACCOUNT DELETION\"을 입력하세요.",
        inputPlaceholder: "ACCOUNT DELETION 입력",
        deleteButton: "내 계정 삭제",
        cancelButton: "취소",
        successMessage: "계정이 성공적으로 삭제되었습니다.",
        errorMessage: "계정 삭제 중 오류가 발생했습니다.",
        confirmationValue: "ACCOUNT DELETION"
      },
      // Footer
      footer: {
        legalNotice: "법적 고지",
        termsOfUse: "이용 약관",
        privacyPolicy: "개인정보 보호정책",
        accessibility: "접근성",
        cookies: "쿠키"
      },
      // Forgot Password Page
      forgotPasswordPage: {
        title: "비밀번호 찾기",
        emailLabel: "이메일",
        emailPlaceholder: "이메일 주소를 입력하세요",
        infoText: "이메일을 입력하시면 비밀번호 재설정을 위한 링크를 보내드립니다.",
        loadingText: "로딩 중...",
        sendButton: "보내기",
        backToLogin: "로그인으로 돌아가기"
      },
      // Header
      header: {
        siteLogoAlt: "사이트 로고",
        about: "회사 소개",
        courseList: "강의 목록",
        teacherDashboard: "대시보드",
        studentHomeworkList: "과제 목록",
        adminDashboard: "대시보드",
        login: "로그인",
        signup: "회원가입",
        profile: "프로필",
        logout: "로그아웃"
      },
      // Login Page
      loginPage: {
        title: "로그인",
        emailLabel: "이메일",
        emailPlaceholder: "이메일 주소를 입력하세요",
        passwordLabel: "비밀번호",
        passwordPlaceholder: "비밀번호를 입력하세요",
        loadingText: "로딩 중...",
        loginButton: "로그인",
        signupButton: "회원가입",
        forgotPassword: "비밀번호 찾기",
        twofaCodeLabel: "2단계 인증 코드",
        twofaCodePlaceholder: "2단계 인증 코드를 입력하세요",
        twofaEmailSent: "2단계 인증 코드가 이메일로 전송되었습니다.",
        verifytwofaButton: "인증 코드 확인",
      },
      // Maintenance
      maintenance: {
        title: "🚧 점검 중인 페이지",
        message: "현재 페이지를 사용할 수 없습니다. 나중에 다시 시도해 주세요."
      },
      // Legal Notice
      legalNotice: {
        title: "법적 고지",
        publisherTitle: "사이트 발행자",
        publisherText: "이 사이트는 'Juju'라는 필명으로 개인에 의해 발행되었습니다.\n문의:",
        hostingTitle: "호스팅",
        hostingText: "이 사이트는 프랑스 스트라스부르에 위치한 OVH SAS에서 호스팅됩니다.\n웹사이트:",
        privacyTitle: "개인정보 보호",
        privacyText: "발행자는 공개적으로 신원을 밝힐 의무가 없으나, 법적 요청 시 호스팅 업체 및 관련 당국에 연락처가 제공됩니다."
      },
      // 404 Error Page
      error404: {
        title: "404",
        message: "죄송합니다! 찾으시는 페이지가 존재하지 않습니다.",
        backHome: "홈으로 돌아가기"
      },
      // Privacy Policy
      privacyPolicy: {
        title: "개인정보 보호정책",
        dataCollectedTitle: "1. 수집되는 데이터",
        dataCollectedText: "계정을 생성할 때, 서비스의 원활한 운영을 위해 이름, 이메일, 역할(학생/교수) 및 IP 주소를 수집합니다.",
        dataUsageTitle: "2. 데이터 사용",
        dataUsageText: "이 데이터는 계정 관리, 인증 및 사용자와의 소통을 위해서만 사용되며, 제3자에게 판매되거나 공유되지 않습니다.",
        retentionTitle: "3. 데이터 보관",
        retentionText: "계정이 활성화되어 있는 동안 데이터가 보관되며, 언제든지 삭제를 요청할 수 있습니다.",
        securityTitle: "4. 보안",
        securityText: "암호화된 비밀번호와 보안 연결 등, 데이터를 보호하기 위한 보안 조치를 적용하고 있습니다.",
        rightsTitle: "5. 사용자 권리",
        rightsText: "법에 따라 귀하는 자신의 데이터에 접근, 수정 또는 삭제를 요청할 수 있으며, 문의는 다음 주소로 해 주십시오: "
      },
      // Profile Page
      profilePage: {
        title: "사용자 프로필",
        personalInfo: "개인 정보",
        usernameLabel: "사용자 이름",
        emailLabel: "이메일",
        updateUsernameButton: "사용자 이름 업데이트",
        updating: "업데이트 중...",
        changePassword: "비밀번호 변경",
        oldPasswordLabel: "현재 비밀번호",
        newPasswordLabel: "새 비밀번호",
        oldPasswordPlaceholder: "현재 비밀번호를 입력하세요",
        newPasswordPlaceholder: "새 비밀번호를 입력하세요",
        updatePasswordButton: "비밀번호 업데이트",
        accountDeletion: "계정 삭제",
        deleteAccountButton: "계정 삭제",
        twofaSettings: "2단계 인증 설정",
        twofaMethodLabel: "2단계 인증 방법",
        errortwofa: "2단계 인증 설정 중 오류가 발생했습니다.",
        oktwofa: "2단계 인증 설정이 완료되었습니다.",
        twofaNone: "없음",
        twofaEmail: "이메일",
        twofaOtp: "OTP (Google Authenticator 등)",
        saving: "저장 중...",
        save2faButton: "저장",
        generatingQr: "QR 코드 생성 중...",
        getQrCodeButton: "QR 코드 받기",
        scanQrInstruction: "2단계 인증을 설정하려면 QR 코드를 인증 앱으로 스캔하세요."
      },
      // Reset Password Page
      resetPasswordPage: {
        title: "비밀번호 재설정",
        newPasswordLabel: "새 비밀번호",
        newPasswordPlaceholder: "새 비밀번호를 입력하세요",
        loadingText: "로딩 중...",
        resetButton: "재설정",
        backToLogin: "로그인 페이지로 돌아가기"
      },
      // Restricted Access
      restrictedAccess: {
        title: "접근 제한",
        message: "이 페이지에 접근할 권한이 없습니다.",
        button: "로그인으로 이동"
      },
      // Signup Page
      signupPage: {
        title: "회원가입",
        emailLabel: "이메일",
        emailPlaceholder: "이메일 주소를 입력하세요",
        emailInfo: "같은 이메일 주소로는 두 개의 계정을 생성할 수 없습니다.",
        usernameLabel: "사용자 이름",
        usernamePlaceholder: "사용자 이름을 선택하세요",
        passwordLabel: "비밀번호",
        passwordPlaceholder: "비밀번호를 생성하세요",
        roleLabel: "역할",
        roleDefault: "역할을 선택하세요",
        roleStudent: "학생",
        roleTeacher: "교수",
        signupButton: "가입하기",
        loadingText: "로딩 중...",
        alreadyHaveAccount: "이미 계정이 있으신가요? 로그인하세요"
      },
      // Student Homeworks
      studentHomeworks: {
        title: "내 할당 과제",
        loading: "과제 로딩 중...",
        noHomework: "현재 할당된 과제가 없습니다.",
        dueDateLabel: "마감일:",
        submitButton: "제출"
      },
      // Student Manager
      studentManager: {
        title: "학생 관리",
        searchPlaceholder: "학생 검색...",
        deleteButton: "삭제",
        addStudentTitle: "학생 추가",
        newStudentPlaceholder: "학생 이메일",
        inviteButton: "초대하기",
        loadingText: "로딩 중...",
      },
      // Student Submit Homework
      studentSubmitHomework: {
        title: "과제 제출",
        loading: "로딩 중...",
        pastDue: "제출 기한이 지났습니다. 더 이상 과제를 제출할 수 없습니다.",
        dueDateLabel: "마감일:",
        downloadLink: "과제 파일 다운로드",
        uploadInstruction: "이 과제는 문서 제출형입니다. 문서를 업로드해 주세요:",
        submitButton: "문서 제출",
        backToList: "과제 목록으로 돌아가기",
        alreadySubmitted: "이미 이 과제를 제출했습니다.",
      },
      // Account Verification
      accountVerification: {
        title: "계정 확인",
        verifying: "확인 중...",
        backToLogin: "로그인으로 돌아가기"
      }
    }
};