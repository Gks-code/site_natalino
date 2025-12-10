// Gerenciamento da cartinha ao Papai Noel
document.addEventListener('DOMContentLoaded', function() {
    const letterForm = document.getElementById('letter-form');
    const previewButton = document.getElementById('preview-letter');
    const printButton = document.getElementById('print-letter');
    const confirmation = document.getElementById('letter-confirmation');
    
    // Atualizar data atual na visualização
    const letterDate = document.getElementById('letter-date');
    if (letterDate) {
        const now = new Date();
        const options = { day: 'numeric', month: 'long', year: 'numeric' };
        letterDate.textContent = now.toLocaleDateString('pt-BR', options);
    }
    
    // Visualizar cartinha
    if (previewButton) {
        previewButton.addEventListener('click', function() {
            updateLetterPreview();
            
            // Rolar suavemente para a visualização
            document.getElementById('letter-preview').scrollIntoView({ 
                behavior: 'smooth',
                block: 'start'
            });
        });
    }
    
    // Imprimir cartinha
    if (printButton) {
        printButton.addEventListener('click', function() {
            updateLetterPreview();
            
            // Criar uma nova janela para impressão
            const printWindow = window.open('', '_blank');
            printWindow.document.write(`
                <!DOCTYPE html>
                <html>
                <head>
                    <title>Sua Cartinha ao Papai Noel</title>
                    <style>
                        body { 
                            font-family: 'Georgia', serif; 
                            line-height: 1.8;
                            padding: 2cm;
                            color: #333;
                            background-color: #f9f3e9;
                        }
                        .letter-header {
                            display: flex;
                            justify-content: space-between;
                            align-items: center;
                            margin-bottom: 2rem;
                            padding-bottom: 1rem;
                            border-bottom: 2px dashed #e63946;
                        }
                        .letter-stamp {
                            font-size: 3rem;
                            color: #e63946;
                        }
                        .letter-date {
                            font-weight: 600;
                            color: #457b9d;
                        }
                        .letter-content {
                            font-size: 1.1rem;
                        }
                        .letter-salutation {
                            font-weight: 600;
                            margin-bottom: 1.5rem;
                            font-size: 1.2rem;
                        }
                        .letter-closing {
                            margin-bottom: 0.5rem;
                            font-weight: 600;
                        }
                        .letter-signature {
                            font-family: cursive;
                            font-size: 2rem;
                            color: #e63946;
                            margin-bottom: 2rem;
                        }
                        .letter-footer {
                            margin-top: 3rem;
                            padding-top: 1rem;
                            border-top: 2px dashed #e63946;
                            display: flex;
                            justify-content: flex-end;
                        }
                        .letter-envelope {
                            display: flex;
                            align-items: center;
                            gap: 0.5rem;
                            color: #457b9d;
                            font-weight: 600;
                        }
                        h1 {
                            color: #b23a48;
                            text-align: center;
                            font-family: cursive;
                        }
                        .print-note {
                            font-style: italic;
                            color: #666;
                            text-align: center;
                            margin-top: 2rem;
                            font-size: 0.9rem;
                        }
                    </style>
                </head>
                <body>
                    <h1>Cartinha ao Papai Noel</h1>
                    <div class="letter-header">
                        <div class="letter-stamp">✉️</div>
                        <div class="letter-date">${document.getElementById('letter-date').textContent}</div>
                    </div>
                    
                    <div class="letter-content">
                        ${document.getElementById('preview-body').innerHTML}
                    </div>
                    
                    <div class="letter-footer">
                        <div class="letter-envelope">
                            📮
                            <span>Endereçado: Papai Noel, Polo Norte</span>
                        </div>
                    </div>
                    
                    <p class="print-note">Esta cartinha foi criada no site Magia do Natal. Feliz Natal!</p>
                    
                    <script>
                        window.onload = function() {
                            window.print();
                            setTimeout(function() {
                                window.close();
                            }, 1000);
                        };
                    </script>
                </body>
                </html>
            `);
            printWindow.document.close();
        });
    }
    
    // Enviar cartinha
    if (letterForm) {
        letterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Validar formulário
            if (validateLetterForm()) {
                updateLetterPreview();
                
                // Mostrar confirmação
                if (confirmation) {
                    confirmation.style.display = 'flex';
                    
                    // Rolagem suave para a confirmação
                    confirmation.scrollIntoView({ 
                        behavior: 'smooth',
                        block: 'start'
                    });
                    
                    // Resetar formulário após 3 segundos
                    setTimeout(() => {
                        letterForm.reset();
                    }, 3000);
                }
            }
        });
    }
    
    // Atualizar visualização da cartinha em tempo real
    const formInputs = letterForm ? letterForm.querySelectorAll('input, textarea, select') : [];
    formInputs.forEach(input => {
        input.addEventListener('input', updateLetterPreview);
        input.addEventListener('change', updateLetterPreview);
    });
});

// Validar formulário da cartinha
function validateLetterForm() {
    const name = document.getElementById('child-name');
    const age = document.getElementById('child-age');
    const country = document.getElementById('child-country');
    const letterContent = document.getElementById('letter-content');
    const wish1 = document.getElementById('wish1');
    
    let isValid = true;
    
    // Validar nome
    if (!name.value.trim()) {
        showError(name, 'Por favor, digite seu nome.');
        isValid = false;
    } else {
        clearError(name);
    }
    
    // Validar idade
    if (!age.value || age.value < 0 || age.value > 120) {
        showError(age, 'Por favor, digite uma idade válida (0-120).');
        isValid = false;
    } else {
        clearError(age);
    }
    
    // Validar país
    if (!country.value) {
        showError(country, 'Por favor, selecione seu país.');
        isValid = false;
    } else {
        clearError(country);
    }
    
    // Validar primeiro presente
    if (!wish1.value.trim()) {
        showError(wish1, 'Por favor, digite pelo menos um presente desejado.');
        isValid = false;
    } else {
        clearError(wish1);
    }
    
    // Validar conteúdo da cartinha
    if (!letterContent.value.trim()) {
        showError(letterContent, 'Por favor, escreva sua mensagem para o Papai Noel.');
        isValid = false;
    } else if (letterContent.value.trim().length < 10) {
        showError(letterContent, 'Sua mensagem está muito curta. Escreva um pouco mais para o Papai Noel.');
        isValid = false;
    } else {
        clearError(letterContent);
    }
    
    return isValid;
}

// Mostrar erro no campo
function showError(input, message) {
    clearError(input);
    
    const error = document.createElement('div');
    error.className = 'error-message';
    error.textContent = message;
    error.style.color = '#e63946';
    error.style.fontSize = '0.9rem';
    error.style.marginTop = '0.3rem';
    
    input.parentNode.appendChild(error);
    input.style.borderColor = '#e63946';
}

// Limpar erro do campo
function clearError(input) {
    const error = input.parentNode.querySelector('.error-message');
    if (error) {
        error.remove();
    }
    input.style.borderColor = '';
}

// Atualizar visualização da cartinha
function updateLetterPreview() {
    // Obter valores do formulário
    const name = document.getElementById('child-name')?.value || '[Seu Nome]';
    const age = document.getElementById('child-age')?.value || '';
    const country = document.getElementById('child-country')?.value || '';
    const behavior = document.getElementById('behavior-comment')?.value || '';
    const wish1 = document.getElementById('wish1')?.value || '';
    const wish2 = document.getElementById('wish2')?.value || '';
    const wish3 = document.getElementById('wish3')?.value || '';
    const letterContent = document.getElementById('letter-content')?.value || '';
    
    // Atualizar saudação
    const salutation = document.getElementById('preview-salutation');
    if (salutation) {
        salutation.textContent = 'Querido Papai Noel,';
    }
    
    // Atualizar corpo da cartinha
    const body = document.getElementById('preview-body');
    if (body) {
        let html = '';
        
        // Se o usuário preencheu algo, mostrar conteúdo personalizado
        if (name !== '[Seu Nome]' || letterContent.trim()) {
            // Começo da carta
            html += `<p>Meu nome é ${name}`;
            
            if (age) {
                html += ` e tenho ${age} anos`;
            }
            
            if (country) {
                const countryNames = {
                    'brasil': 'do Brasil',
                    'portugal': 'de Portugal',
                    'eua': 'dos Estados Unidos',
                    'canada': 'do Canadá',
                    'outro': 'de outro país'
                };
                html += `. Eu moro ${countryNames[country] || ''}`;
            }
            
            html += `.</p>`;
            
            // Comportamento
            if (behavior.trim()) {
                html += `<p>${behavior}</p>`;
            } else {
                html += `<p>Este ano, me esforcei para ser uma boa pessoa e ajudar meus pais e amigos.</p>`;
            }
            
            // Desejos
            if (wish1.trim() || wish2.trim() || wish3.trim()) {
                html += `<p>Se for possível, eu gostaria muito de receber:`;
                html += `<ul style="margin-left: 1.5rem; margin-top: 0.5rem;">`;
                if (wish1.trim()) html += `<li>${wish1}</li>`;
                if (wish2.trim()) html += `<li>${wish2}</li>`;
                if (wish3.trim()) html += `<li>${wish3}</li>`;
                html += `</ul>`;
                html += `</p>`;
            }
            
            // Mensagem personalizada
            if (letterContent.trim()) {
                html += `<p>${letterContent.replace(/\n/g, '</p><p>')}</p>`;
            } else {
                html += `<p>Espero que você e seus ajudantes estejam bem. Eu acredito muito no espírito natalino e tento espalhar alegria por onde passo.</p>`;
                html += `<p>Sei que você trabalha muito para atender todos os pedidos, então mesmo que não consiga trazer todos os presentes, ficarei feliz com qualquer coisa. O que mais importa é o amor e a união da família.</p>`;
            }
            
            // Promessa
            html += `<p>Prometo continuar me esforçando para ser uma pessoa melhor no próximo ano.</p>`;
        } else {
            // Conteúdo padrão
            html = `<p>Sua cartinha aparecerá aqui após preencher o formulário.</p>`;
            html += `<p>Depois de escrever, você pode visualizar, imprimir e enviar diretamente para o Papai Noel!</p>`;
        }
        
        body.innerHTML = html;
    }
    
    // Atualizar despedida
    const closing = document.getElementById('preview-closing');
    if (closing) {
        closing.textContent = 'Com carinho,';
    }
    
    // Atualizar assinatura
    const signature = document.getElementById('preview-signature');
    if (signature) {
        signature.textContent = name;
    }
}