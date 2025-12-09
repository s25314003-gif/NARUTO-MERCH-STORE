/**
 * NARUTO MERCH STORE - MAIN JAVASCRIPT
 * Created by: Galib Bin Alam (ID: 25314003)
 * 
 * FEATURES IMPLEMENTED:
 * 1. Welcome message that appears ONLY on index page
 * 2. Interactive "Discover Your Ninja Identity" quiz with user input
 * 3. Dynamic character results with images and descriptions
 * 4. Cart functionality
 * 5. Smooth animations and transitions
 */

// ==========================================
// REQUIREMENT A: WELCOME MESSAGE (INDEX ONLY)
// ==========================================
document.addEventListener('DOMContentLoaded', function() {
    // Check if we're on the index page by looking for the welcome message container
    const welcomeContainer = document.getElementById('welcome-message');
    
    if (welcomeContainer) {
        // Display animated welcome message only on index page
        displayWelcomeMessage();
    }
    
    // Initialize quiz if it exists
    const quizContainer = document.getElementById('quiz-container');
    if (quizContainer) {
        initializeQuiz();
    }
    
    // Initialize cart functionality
    initializeCart();
});

// Welcome Message Function - Only runs on index.html
function displayWelcomeMessage() {
    const welcomeContainer = document.getElementById('welcome-message');
    
    // Array of welcome messages with Naruto theme
    const messages = [
        "🍜 Welcome, Future Hokage! Discover Your Ninja Way! 🍜",
        "⚡ Believe It! Your Journey to the Best Merch Starts Here! ⚡",
        "🔥 Welcome to the Hidden Leaf's #1 Merch Store! 🔥",
        "🌟 Dattebayo! Find Your Perfect Naruto Collection! 🌟"
    ];
    
    // Randomly select a message
    const randomMessage = messages[Math.floor(Math.random() * messages.length)];
    
    // Display the message with animation
    welcomeContainer.innerHTML = `
        <p style="margin: 0; padding: 0; text-shadow: 2px 2px 4px rgba(0,0,0,0.3);">
            ${randomMessage}
        </p>
    `;
    
    // Optional: Auto-hide after 8 seconds with fade-out
    setTimeout(() => {
        welcomeContainer.style.transition = 'opacity 1s ease-out, transform 1s ease-out';
        welcomeContainer.style.opacity = '0';
        welcomeContainer.style.transform = 'translateY(-50px)';
        
        setTimeout(() => {
            welcomeContainer.style.display = 'none';
        }, 1000);
    }, 8000);
}

// ==========================================
// REQUIREMENT C: INTERACTIVE NINJA QUIZ
// ==========================================
function initializeQuiz() {
    let currentQuestion = 1;
    let answers = {
        naruto: 0,
        sasuke: 0,
        sakura: 0,
        kakashi: 0
    };
    
    // Character data with images and descriptions
    const characterData = {
        naruto: {
            name: "Naruto Uzumaki",
            image: "https://sspark.genspark.ai/cfimages?u1=kl8Bd%2Bfn2G3Jn2f%2BVRr%2FeE%2B%2BTBx51B24YPj%2BFRNsdlFLe2A8FX8B%2B6189UvD5iSsMriXiER1M949nL%2Flk4dtDgB6ioXDBx8WSDwBjmZFkHKw%2ByQV9bAw&u2=SO4gyYIG4fjrhk5v&width=2560",
            description: "You're just like Naruto! You never give up, always believe in yourself, and value your friends above all else. Your determination and positive attitude inspire everyone around you. Your ninja way is to never go back on your word!"
        },
        sasuke: {
            name: "Sasuke Uchiha",
            image: "https://sspark.genspark.ai/cfimages?u1=bLkq2svkuHRPfX9kkDi5wCA9Kt%2BigQJgruQnuMquowSaFX1%2F7NaBOP2JshrX7dV8L2iDrXQ1vrpdBZc5QFqnROIQxlewrFtncjWK95WnXSyJpg%3D%3D&u2=Zqvz4Mc9ONJ3QfFW&width=2560",
            description: "You're like Sasuke! You're naturally talented, driven, and focused on your goals. You have a strong sense of justice and aren't afraid to walk your own path. Your determination and skill make you a force to be reckoned with!"
        },
        sakura: {
            name: "Sakura Haruno",
            image: "https://sspark.genspark.ai/cfimages?u1=p%2BIy3gsCC9i3EdONUN4Ao70kLB%2Bbup35erqvGCGXI5q8PBOXjruzttu81VupI4BwFbsq&u2=244LZdRMJ8hCHzX1&width=2560",
            description: "You're like Sakura! You're intelligent, precise, and always working hard to improve yourself. You care deeply about your friends and have incredible inner strength. Your determination to prove yourself makes you unstoppable!"
        },
        kakashi: {
            name: "Kakashi Hatake",
            image: "https://sspark.genspark.ai/cfimages?u1=9b12zlxA8XV8AKwVvp9G1h7Do2aq4jw%2FTjclci3UpNafXOGkw23TMeV5BQmnLBM5AvUhBgfoi864rw6u6i%2F39Bf3tpibkFn0fJAaikiuR7wlMRA%3D&u2=H7dB7SyKdTvZ8hZf&width=2560",
            description: "You're like Kakashi! You're wise, strategic, and skilled in many areas. You value teamwork and protecting those you care about. Your calm demeanor and tactical thinking make you a natural leader!"
        }
    };
    
    // Add click event listeners to all quiz buttons
    const quizButtons = document.querySelectorAll('.quiz-btn');
    quizButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Get the answer value
            const answer = this.getAttribute('data-answer');
            answers[answer]++;
            
            // Move to next question
            const currentQuestionEl = document.querySelector('.quiz-question.active');
            currentQuestionEl.classList.remove('active');
            
            currentQuestion++;
            
            if (currentQuestion <= 3) {
                // Show next question
                const nextQuestion = document.querySelector(`[data-question="${currentQuestion}"]`);
                nextQuestion.classList.add('active');
            } else {
                // Show result
                showQuizResult();
            }
        });
    });
    
    // Restart quiz button
    document.getElementById('restart-quiz').addEventListener('click', function() {
        // Reset quiz
        currentQuestion = 1;
        answers = {
            naruto: 0,
            sasuke: 0,
            sakura: 0,
            kakashi: 0
        };
        
        // Hide result
        document.getElementById('quiz-result').classList.add('hidden');
        
        // Show first question
        document.querySelectorAll('.quiz-question').forEach(q => q.classList.remove('active'));
        document.querySelector('[data-question="1"]').classList.add('active');
    });
    
    function showQuizResult() {
        // Find the character with most points
        let maxScore = 0;
        let resultCharacter = 'naruto';
        
        for (let character in answers) {
            if (answers[character] > maxScore) {
                maxScore = answers[character];
                resultCharacter = character;
            }
        }
        
        // Get character data
        const character = characterData[resultCharacter];
        
        // Update result display
        document.getElementById('result-image').src = character.image;
        document.getElementById('result-character').textContent = `You are ${character.name}!`;
        document.getElementById('result-description').textContent = character.description;
        
        // Hide quiz, show result
        document.getElementById('quiz-container').style.display = 'none';
        document.getElementById('quiz-result').classList.remove('hidden');
    }
}

// ==========================================
// CART FUNCTIONALITY
// ==========================================
function initializeCart() {
    let cartCount = 0;
    const cartCountElement = document.querySelector('.cart-count');
    
    // Add to cart buttons
    const addToCartButtons = document.querySelectorAll('.btn-add-cart');
    addToCartButtons.forEach(button => {
        button.addEventListener('click', function() {
            cartCount++;
            cartCountElement.textContent = cartCount;
            
            // Visual feedback
            this.textContent = 'Added!';
            this.style.background = 'linear-gradient(135deg, #28a745, #20c997)';
            
            // Animate cart icon
            const cartIcon = document.querySelector('.cart-icon');
            cartIcon.style.animation = 'none';
            setTimeout(() => {
                cartIcon.style.animation = 'bounce 0.5s ease';
            }, 10);
            
            // Reset button after 2 seconds
            setTimeout(() => {
                this.textContent = 'Add to Cart';
                this.style.background = '';
            }, 2000);
            
            // Show notification
            showNotification('Item added to cart!');
        });
    });
}

// ==========================================
// NOTIFICATION SYSTEM
// ==========================================
function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: linear-gradient(135deg, #FF6B35, #FFA500);
        color: white;
        padding: 1rem 2rem;
        border-radius: 10px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
        z-index: 10000;
        font-weight: 600;
        animation: slideInRight 0.5s ease-out;
    `;
    
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.5s ease-out';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 500);
    }, 3000);
}

// ==========================================
// SMOOTH SCROLL FOR NAVIGATION
// ==========================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add CSS for animations dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);