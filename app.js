// Initialiser EmailJS avec la clé publique
(function() {
    emailjs.init('HxVreKjMRIlu3SaTG');
})();

let userData = {};
let currentStep = 0;
const totalSteps = 3;

function updateProgress() {
    const progress = (currentStep / totalSteps) * 100;
    document.getElementById('progressFill').style.width = progress + '%';
    const bar = document.querySelector('.progress-bar');
    if (bar) {
        bar.setAttribute('aria-valuenow', String(Math.round(progress)));
    }
}

function showSection(sectionId) {
    document.querySelectorAll('.form-section').forEach(section => {
        section.classList.remove('active');
    });
    document.getElementById(sectionId).classList.add('active');
}

function toggleCheckbox() {
    const checkbox = document.getElementById('acceptTerms');
    checkbox.checked = !checkbox.checked;
    updateContinueButton();
}

function updateContinueButton() {
    const checkbox = document.getElementById('acceptTerms');
    const continueBtn = document.getElementById('continueBtn');
    continueBtn.disabled = !checkbox.checked;
}

function proceedToRegistration() {
    const checkbox = document.getElementById('acceptTerms');
    if (!checkbox.checked) {
        alert('Veuillez accepter les conditions d\'utilisation pour continuer.');
        return;
    }
    try {
        localStorage.setItem('termsAccepted', 'true');
    } catch (e) {
        console.warn('Impossible d\'enregistrer l\'acceptation des conditions:', e);
    }
    currentStep = 1;
    updateProgress();
    showSection('inscriptionSection');
    window.scrollTo(0, 0);
}

// Écouter les changements sur la checkbox
window.addEventListener('DOMContentLoaded', function() {
    document.getElementById('acceptTerms').addEventListener('change', updateContinueButton);
});

function retourInscription() {
    currentStep = 1;
    updateProgress();
    showSection('inscriptionSection');
}

function calculateScore(testData) {
    let totalPoints = 0;
    const maxPoints = 100;

    // Récupérer les points de chaque réponse
    totalPoints += parseInt(testData.q1Points);
    totalPoints += parseInt(testData.q2Points);
    totalPoints += parseInt(testData.q3Points);
    totalPoints += parseInt(testData.q4Points);
    totalPoints += parseInt(testData.q5Points);

    const percentage = totalPoints;

    let category, description, icon;

    if (percentage >= 90) {
        category = "Fidélité Exemplaire";
        description = "Vous êtes extrêmement fidèle et engagé(e) dans votre relation. Votre loyauté est remarquable et vous accordez une grande importance aux valeurs de confiance et d'engagement.";
        icon = "🏆";
    } else if (percentage >= 75) {
        category = "Très Fidèle";
        description = "Vous démontrez un fort niveau de fidélité. Vous valorisez votre relation et faites des efforts constants pour maintenir la confiance avec votre partenaire.";
        icon = "⭐";
    } else if (percentage >= 60) {
        category = "Fidélité Modérée";
        description = "Vous montrez un engagement raisonnable, mais il y a des aspects de la fidélité qui pourraient être renforcés. La communication avec votre partenaire pourrait être bénéfique.";
        icon = "💛";
    } else if (percentage >= 40) {
        category = "Fidélité Fragile";
        description = "Votre niveau de fidélité présente des défis. Il serait important de réfléchir à vos priorités relationnelles et peut-être de discuter ouvertement avec votre partenaire.";
        icon = "⚠️";
    } else {
        category = "Attention Requise";
        description = "Les résultats suggèrent des difficultés importantes avec la fidélité. Une réflexion profonde sur vos engagements et peut-être un accompagnement pourrait être utile.";
        icon = "🔴";
    }

    return { percentage, category, description, icon };
}

// Gestion du formulaire d'inscription
document.addEventListener('DOMContentLoaded', function() {
    // Si les conditions ont déjà été acceptées, passer directement à l'inscription
    try {
        const accepted = localStorage.getItem('termsAccepted') === 'true';
        if (accepted) {
            currentStep = 1;
            updateProgress();
            showSection('inscriptionSection');
            window.scrollTo(0, 0);
        }
    } catch (e) {
        console.warn('Impossible de lire termsAccepted:', e);
    }

    document.getElementById('inscriptionForm').addEventListener('submit', function(e) {
        e.preventDefault();
        
        userData = {
            nom: document.getElementById('nom').value.trim(),
            partenaire: document.getElementById('partenaire').value.trim(),
            email: document.getElementById('email').value.trim() || 'Non renseigné',
            telephone: document.getElementById('telephone').value.trim() || 'Non renseigné',
            age: document.getElementById('age').value || 'Non renseigné',
            sexe: document.getElementById('sexe').value || 'Non renseigné'
        };

        currentStep = 2;
        updateProgress();
        showSection('testSection');
        window.scrollTo(0, 0);
    });
});

// Gestion du formulaire de test
document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('testForm').addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Vérifier que toutes les questions ont une réponse
        const q1 = document.querySelector('input[name="q1"]:checked');
        const q2 = document.querySelector('input[name="q2"]:checked');
        const q3 = document.querySelector('input[name="q3"]:checked');
        const q4 = document.querySelector('input[name="q4"]:checked');
        const q5 = document.querySelector('input[name="q5"]:checked');

        if (!q1 || !q2 || !q3 || !q4 || !q5) {
            alert('Veuillez répondre à toutes les questions obligatoires.');
            return;
        }

        showSection('loadingSection');

        const testData = {
            q1: q1.value,
            q1Points: q1.dataset.points,
            q2: q2.value,
            q2Points: q2.dataset.points,
            q3: q3.value,
            q3Points: q3.dataset.points,
            q4: q4.value,
            q4Points: q4.dataset.points,
            q5: q5.value,
            q5Points: q5.dataset.points,
            commentaires: document.getElementById('commentaires').value.trim()
        };

        // Calculer le score
        const result = calculateScore(testData);

        // Préparer les paramètres pour EmailJS
        const templateParams = {
            from_name: userData.nom,
            user_email: userData.email,
            user_phone: userData.telephone,
            user_age: userData.age,
            user_sexe: userData.sexe,
            partner_name: userData.partenaire,
            answer_1: testData.q1,
            answer_2: testData.q2,
            answer_3: testData.q3,
            answer_4: testData.q4,
            answer_5: testData.q5,
            user_comments: testData.commentaires || 'Aucun commentaire',
            final_score: result.percentage + '%',
            fidelity_category: result.category,
            result_description: result.description,
            test_date: new Date().toLocaleString('fr-FR', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
            }),
            message: `
NOUVEAU TEST DE FIDÉLITÉ REÇU
==============================

📋 INFORMATIONS PERSONNELLES
----------------------------
Nom complet: ${userData.nom}
Email: ${userData.email}
Téléphone: ${userData.telephone}
Âge: ${userData.age} ans
Sexe: ${userData.sexe}
Nom du partenaire: ${userData.partenaire}

❓ RÉPONSES AUX QUESTIONS
------------------------
Question 1 - En couple?: ${testData.q1} (${testData.q1Points} points)
Question 2 - Déjà été infidèle?: ${testData.q2} (${testData.q2Points} points)
Question 3 - Réaction à la séduction?: ${testData.q3} (${testData.q3Points} points)
Question 4 - Importance de la fidélité?: ${testData.q4} (${testData.q4Points} points)
Question 5 - Apps de rencontre?: ${testData.q5} (${testData.q5Points} points)

💬 COMMENTAIRES
--------------
${testData.commentaires || 'Aucun commentaire additionnel'}

📊 RÉSULTAT FINAL
-----------------
Score de fidélité: ${result.percentage}%
Catégorie: ${result.category}
Description: ${result.description}

📅 Date du test: ${new Date().toLocaleString('fr-FR', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
            })}
            `
        };

        // Envoyer l'email via EmailJS
        emailjs.send('service_eohctar', 'template_gqz33dm', templateParams)
            .then(function(response) {
                console.log('Email envoyé avec succès!', response.status, response.text);
                
                // Afficher les résultats à l'utilisateur
                document.getElementById('resultIcon').textContent = result.icon;
                document.getElementById('resultPercentage').textContent = result.percentage + '%';
                document.getElementById('resultTitle').textContent = result.category;
                document.getElementById('resultDescription').textContent = result.description;
                document.getElementById('resultDetails').innerHTML = `
                    <strong>Participant:</strong> ${userData.nom}<br>
                    <strong>Partenaire:</strong> ${userData.partenaire}<br>
                    <strong>Date du test:</strong> ${new Date().toLocaleDateString('fr-FR')}
                `;
                
                // Incrémenter le nombre de tentatives et gérer l'affichage du message de remerciement
                try {
                    const attempts = parseInt(localStorage.getItem('testAttempts') || '0', 10) + 1;
                    localStorage.setItem('testAttempts', String(attempts));
                    const banner = document.getElementById('thankYouBanner');
                    if (banner) {
                        banner.style.display = attempts >= 5 ? 'block' : 'none';
                    }

                    const remainingMsg = document.getElementById('remainingAttemptsMsg');
                    const remainingText = document.getElementById('remainingAttemptsText');
                    const remaining = Math.max(5 - attempts, 0);
                    if (remainingMsg && remainingText) {
                        if (attempts < 5) {
                            remainingMsg.style.display = 'block';
                            remainingText.textContent = `Encore ${remaining} tentative${remaining > 1 ? 's' : ''} avant l\u2019apparition du message de remerciement.`;
                        } else {
                            remainingMsg.style.display = 'none';
                            remainingText.textContent = '';
                        }
                    }
                } catch (e) {
                    console.warn('Impossible de lire/écrire dans localStorage:', e);
                }

                showSection('resultSection');
                const announcer = document.getElementById('resultAnnouncement');
                if (announcer) {
                    announcer.textContent = `Résultat: ${result.percentage}%, ${result.category}.`;
                }
                const resultTitleEl = document.getElementById('resultTitle');
                if (resultTitleEl && typeof resultTitleEl.focus === 'function') {
                    resultTitleEl.focus();
                }
                window.scrollTo(0, 0);
            }, function(error) {
                console.error('Erreur lors de l\'envoi:', error);
                alert('Une erreur est survenue lors de l\'envoi. Veuillez réessayer.\n\nDétails: ' + (error.text || 'Erreur inconnue'));
                showSection('testSection');
            });
    });
});

// Initialiser la barre de progression au chargement
updateProgress();

// Démarrer un nouveau test sans repasser par les conditions d'utilisation
function startNewTest() {
    try {
        localStorage.setItem('termsAccepted', 'true');
    } catch (e) {
        console.warn('Impossible d\'écrire termsAccepted:', e);
    }
    // Réinitialiser uniquement le formulaire du test (on conserve les infos d'inscription pour la continuité)
    const testForm = document.getElementById('testForm');
    if (testForm) {
        testForm.reset();
    }
    // Nettoyer les messages/bandeaux potentiellement visibles
    const banner = document.getElementById('thankYouBanner');
    if (banner) banner.style.display = 'none';
    const remainingMsg = document.getElementById('remainingAttemptsMsg');
    const remainingText = document.getElementById('remainingAttemptsText');
    if (remainingMsg) remainingMsg.style.display = 'none';
    if (remainingText) remainingText.textContent = '';

    // Aller directement à l'inscription
    currentStep = 1;
    updateProgress();
    showSection('inscriptionSection');
    window.scrollTo(0, 0);
}
