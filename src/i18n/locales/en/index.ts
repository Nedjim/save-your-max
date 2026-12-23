export const en = {
  actions: {
    add: 'Add',
    back: 'Back',
    create: 'Create',
    update: 'Update',
    save: 'Save',
    send: 'Send',
    delete: 'Delete',
    cancel: 'Cancel',
    logout: 'Logout',
    loadMore: 'Load more results',
    ok: 'Ok',
    yes: 'Yes',
  },
  states: {
    loading: 'Loading...',
  },
  modal: {
    delete_warning: 'This action cannot be undone.',
  },
  success: {
    saved: 'Your changes have been saved.',
  },
  errors: {
    default: 'Something went wrong. Please try again.',
    invalid_url: 'Please enter a valid URL.',
  },
  auth: {
    signin_title: 'Sign in',
    signin_description: 'Enter your email and password.',
    signup_title: 'Create an account',
    signup_description:
      ' Enter your email and password to create your account.',
    signup_confirm_error_title: 'Invalid verification link',
    signup_confirm_error_description:
      'This verification link is invalid or has expired. Please restart signup to receive a new verification link.',
    signup_exchange_code_error:
      "Your account has been confirmed, but we couldn't sign you in automatically. Please try signing in manually or contact our support team if the issue persists",
    signup_exchange_empty_user:
      'Unable to complete your account creation. Please try again.',
    signup_create_profile_error:
      'We were unable to create your profile. Please contact our support team for assistance.',
    signup_create_profile_success:
      'Welcome aboard! Your account was created successfully.',
    delete_account_title: 'Delete account',
    delete_account_description: 'Your account is about to be deleted.',
    reset_email_title: 'Change email address',
    reset_password_title: 'Reset your password',
    reset_password_description:
      'Enter your email to receive a password reset link.',
    field_email: 'E-mail',
    field_password: 'Password',
    field_confirmedPassword: 'Confirm password',
    field_confirmedEmail: 'Confirm email address',
    forgot_password: 'Forgot your password ?',
    email_sent_title: 'Your email has been sent successfully!',
    email_sent_signup_description:
      'Please check your email to confirm your account and complete registration.',
    email_sent_reset_password_description:
      'If an account exists, you’ll receive a password reset link shortly. Please follow the instructions.',
    reset_password_done_description:
      'Your password has been successfully updated. Please sign in with your new password.',
  },
  home: {
    navigation_title: 'Home',
  },
  planner: {
    navigation_title: 'Planner',
  },
  profile: {
    navigation_title: 'Profil',
    name: 'Name',
    name_placeholder: 'Ex: John',
    surname: 'Surname',
    surname_placeholder: 'Ex: Doe',
    pseudo: 'Pseudo',
    pseudo_placeholder: 'Ex: Mimi Siku',
    date_of_birth: 'Date of birth',
    delete_title: 'Delete profile',
    delete_message:
      'This will permanently delete your profile and all associated data.',
  },
  performances: {
    create_page_title: 'Add Performance',
    weight_label: 'Weight (kg)',
    weight_placeholder: 'Ex: 34 kg',
    reps_label: 'Repetitions',
    reps_placeholder: 'Ex: 10 reps',
    duration_label: 'Duration',
    distance_label: 'Distance (m)',
    distance_placeholder: 'ex. 250',
    create_button: 'Add performance',
    create_success: 'Nice! Your performance is added.',
    rest_between_sets_label: 'Rest time between sets (seconds)',
    rest_between_sets_placeholder: 'e.g. 90 sec',
    delete_title: 'Delete performance',
    delete_modale_title: 'Delete performance ?',
    delete_message:
      'This will permanently delete this performance and all its associated sets.',
    empty_state_description:
      'You don’t have any performances yet. Create your first one to get started.',
    best_estimated_one_rm: 'Best Estimated 1RM',
    pr: 'PR',
    history_banner_title: 'History',
    history_banner_result_one: '{{results}} / {{count}} result',
    history_banner_result_other: '{{results}} / {{count}} results',
    add_new_button: 'Add a new performance',
    add_new_set: 'Add set',
    set_stepper_title: 'STEPS',
    set_item_accessibility_label: 'Set {{value}}',
    delete_set: 'Remove set',
    edit_page_title: 'Edit performance',
    edit_success: 'Your performance is updated.',
    load_error: 'Unable to load this performance.',
    not_found: 'This performance could not be found or no longer exists.',
    exercise_load_error: 'Unable to load this exercise.',
    exercise_not_found: 'This exercise could not be found or no longer exists.',
    card_rest_field_one: 'Rest: {{count}} seconde',
    card_rest_field_other: 'Rest: {{count}} secondes',
  },
  exercises: {
    navigation_title: 'Exercises',
    create_page_title: 'Create Exercise',
    create_title_label: 'Name',
    create_title_placeholder: 'Squat, bench press...',
    create_metrics_label: 'Performance Metrics',
    create_metrics_description:
      'Select the metrics for which you want to calculate personal records (PRs).',
    create_button: 'Add exercise',
    create_success: 'Exercise {{title}} was created successfully 🎉',
    delete_title: 'Delete exercise ?',
    delete_message:
      'This exercise and all associated performances will be permanently deleted.',
    empty_state_description:
      'You don’t have any exercises yet. Create your first one to get started.',
    empty_state_button: 'Add your first exercise',
  },
} as const;
