export const fr = {
  actions: {
    add: 'Ajouter',
    back: 'Retour',
    create: 'Créer',
    edit: 'Modifier',
    update: 'Mettre à jour',
    save: 'Sauvegarder',
    send: 'Envoyer',
    delete: 'Supprimer',
    cancel: 'Annuler',
    logout: 'Déconnexion',
    loadMore: 'Charger plus de résultats',
    ok: 'Ok',
    yes: 'Oui',
  },
  states: {
    loading: 'Chargement...',
  },
  modal: {
    delete_warning: 'Cette action est irréversible.',
  },
  success: {
    saved: 'Vos modifications ont été enregistrées.',
  },
  errors: {
    default: 'Une erreur est survenue. Veuillez réessayer.',
    invalid_url: 'Veuillez utiliser une URL valide',
  },
  auth: {
    signin_title: 'Connexion',
    signin_description: 'Entrez votre email et votre mot de passe.',
    signup_title: 'Créer un compte',
    signup_description:
      'Entrez votre e-mail et votre mot de passe pour créer un compte.',
    signup_confirm_error_title: 'Lien de vérification invalide',
    signup_confirm_error_description:
      'Ce lien de vérification est invalide ou a expiré. Relancez l’inscription pour recevoir un nouveau lien.',
    signup_exchange_code_error:
      "Votre compte a bien été confirmé, mais la connexion automatique a échoué. Essayez de vous connecter manuellement ou contactez notre équipe d'assistance si le problème persiste.",
    signup_exchange_empty_user:
      'Impossible de finaliser la création de votre compte. Veuillez réessayer.',
    signup_create_profile_error:
      "La création de votre profil a échoué. Veuillez contacter notre équipe d'assistance pour obtenir de l'aide.",
    signup_create_profile_success:
      'Bienvenue ! Votre compte a été créé avec succès.',
    delete_account_title: 'Supprimer le compte',
    delete_account_description:
      'Vous êtes sur le point de supprimer de votre compte.',
    reset_email_title: 'Modifier l’adresse e-mail',
    reset_password_title: 'Réinitialiser le mot de passe',
    reset_password_description:
      'Entrez votre e-mail pour recevoir un lien de réinitialisation du mot de passe.',
    field_email: 'E-mail',
    field_password: 'Mot de passe',
    field_confirmedPassword: 'Confirmez votre mot de passe',
    field_confirmedEmail: 'Confirmez votre adresse e-mail',
    forgot_password: 'Mot de passe oublié ?',
    email_sent_title: 'Votre e-mail a bien été envoyé.',
    email_sent_signup_description:
      'Veuillez consulter votre e-mail pour confirmer votre compte.',
    email_sent_reset_password_description:
      'Si un compte existe, vous recevrez bientôt un lien de réinitialisation du mot de passe. Veuillez suivre les instructions.',
    reset_password_done_description:
      'Votre mot de passe a été mis à jour. Veuillez vous connecter.',
    reset_email_done_description:
      'Votre e-mail a été mis à jour avec succès. Veuillez vous connecter avec votre nouvel e-mail.',
  },
  home: {
    navigation_title: 'Accueil',
  },
  planner: {
    navigation_title: 'Planner',
  },
  profile: {
    navigation_title: 'Profile',
    name: 'Nom',
    name_placeholder: 'Ex: John',
    surname: 'Prénom',
    surname_placeholder: 'Ex: Doe',
    pseudo: 'Pseudo',
    pseudo_placeholder: 'Ex: Mimi Siku',
    date_of_birth: 'Date de naissance',
    delete_title: 'Supprimer votre profile',
    delete_message:
      'Cette action supprimera définitivement votre profil ainsi que toutes les données qui lui sont associées.',
  },
  metrics: {
    weight: 'Poids',
    reps: 'Reps',
    duration: 'Durée',
    distance: 'Distance',
  },
  performances: {
    route_edit_title: 'Modifier',
    route_add_new_title: 'Ajouter',
    success_deleted: 'Performance supprimée avec succès',
    create_page_title: 'Ajouter une performance',
    weight_label: 'Poids (kg)',
    weight_placeholder: 'Ex: 34 kg',
    reps_label: 'Répétitions',
    reps_placeholder: 'Ex: 10 reps',
    duration_label: 'Durée',
    distance_label: 'Distance (m)',
    distance_placeholder: 'ex. 250',
    create_button: 'Ajouter la performance',
    create_success: 'Parfait! Votre performance a été ajouté.',
    rest_between_sets_label: 'Temps de récupération (secondes)',
    rest_between_sets_placeholder: 'Ex: 90 s',
    delete_title: 'Supprimer la performance',
    delete_modale_title: 'Supprimer la performance ?',
    delete_message:
      'Cette action supprimera définitivement cette performance et toutes ses séries associées.',
    empty_state_description:
      'Aucune performance pour le moment. Créez la première pour commencer.',
    best_estimated_one_rm: 'Meilleur 1RM estimé',
    pr: 'PR',
    history_banner_title: 'Historique',
    history_banner_result_one: '{{results}} / {{count}} resultat',
    history_banner_result_other: '{{results}} / {{count}} resultats',
    add_new_button: 'Ajouter une performance',
    add_new_set: 'Ajouter une série',
    set_stepper_title: 'SÉRIES',
    set_item_accessibility_label: 'Série {{value}}',
    delete_set: 'Supprimer la série',
    edit_page_title: 'Modifier la performance',
    edit_success: 'Votre performance a été mise à jour.',
    load_error: 'Impossible de charger cette performance.',
    not_found: "Cette performance est introuvable ou n'existe plus.",
    exercise_load_error: 'Impossible de charger cet exercice.',
    exercise_not_found: "Cet exercice est introuvable ou n'existe plus.",
    card_sets_field_one: '{{count}} serie',
    card_sets_field_other: '{{count}} series',
    card_rest_field_one: 'Repos: {{count}} seconde',
    card_rest_field_other: 'Repos: {{count}} secondes',
    detail_title: 'PERFORMANCE',
    detail_subtitle: 'Résumé de ta séance',
    detail_summary_sets_label: 'Séries',
    detail_summary_rest_label: 'Repos',
    detail_summary_rest_description: 'entre les séries',
    detail_sets_detail_title: 'Détail des séries',
    detail_sets_detail_subtitle: 'Retrouve tes résultats série par série',
    detail_empty_sets: 'Aucune série enregistrée',
    detail_table_set_header_title: 'Séries',
    detail_last_update: 'Mis à jour le {{date}}',
  },
  exercises: {
    navigation_title: 'Exercices',
    create_page_title: 'Créer un exercice',
    create_title_label: "Nom de l'exercice",
    create_title_placeholder: 'Ex: Squat, développé couché...',
    create_metrics_label: 'Métriques de performance',
    create_metrics_description:
      'Sélectionne les métriques pour lesquelles tu souhaites calculer des records personnels (PR).',
    create_button: "Ajouter l'exercice",
    create_success: 'Votre exercice: {{title}} a été créé avec succès!',
    delete_title: "Supprimer l'exercice ?",
    delete_message:
      'Cet exercice et toutes les performances associées seront définitivement supprimés.',
    empty_state_description:
      'Aucun exercice pour le moment. Créez le premier pour commencer.',
    empty_state_button: 'Ajouter votre premier exercice',
  },
} as const;
