const projects = {
    1: {
        images: ['img/ERP0.png', 'img/ERP1.png', 'img/ERP2.png', 'img/ERP3.png', 'img/ERP4.png', 'img/ERP5.png', 'img/ERP6.png', 'img/ERP7.png'],
        description: 'Este es el proyecto número 1. Es una aplicación creada con micro servicios web, creada para una empresa, con entorno de desarrollo en Node JS, para el backend se uso Nest y para el frontend se utilizo Angular. Es un sistema ERP el cual cuenta con un login con JWT, cuenta con CRUD en la administración de catálogos.'
    },
    2: {
        images: ['img/trivia1.png', 'img/trivia2.png', 'img/trivia3.png'],
        description: 'Este es el proyecto número 2. Este proyecto es una práctica con React js, es una trivia de cultura general Mexicana.'
    },
    3: {
        images: ['img/naruto1.png', 'img/naruto2.png', 'img/naruto3.png'],
        description: 'Este es el proyecto número 5. Este proyecto es una práctica con React js, es una trivia de una caricatura japonesa.'
    },
    4: {
        images: ['img/dom.png', 'img/dom2.png'],
        description: 'Este es el proyecto número 4. Este proyecto es una práctica de manipulación del DOM.'
    },
    5: {
        images: ['img/emoji1.png', 'img/emoji2.png', 'img/emoji3.png'],
        description: 'Este es el proyecto número 5. Este proyecto es una práctica con React, es una búsqueda de emojis.'
    }
};

function showMain() {
    document.getElementById('mainScreen').classList.remove('hidden');
    document.getElementById('menuScreen').classList.add('hidden');
    document.getElementById('contentScreen').classList.add('hidden');
}

function showMenu() {
    document.getElementById('mainScreen').classList.add('hidden');
    document.getElementById('menuScreen').classList.remove('hidden');
    document.getElementById('contentScreen').classList.add('hidden');
}

function showContent(type) {
    document.getElementById('mainScreen').classList.add('hidden');
    document.getElementById('menuScreen').classList.add('hidden');
    document.getElementById('contentScreen').classList.remove('hidden');

    const titleEl = document.getElementById('contentTitle');
    const bodyEl = document.getElementById('contentBody');

    switch(type) {
        case 'about':
            titleEl.textContent = 'Sobre Mí';
            bodyEl.innerHTML = `
                <div class="cv-content">
                    <section>
                        <h3>🌟 Acerca de Mí</h3>
                        <p>Soy una persona amigable, trabajadora y ordenada. Mis pasatiempos son realizar una actividad física, ver anime y cocinar. Actualmente me encuentro estudiando la Ingeniería en Desarrollo de Software, de 41 materias me encuentro en la materia 29, con un promedio de 9.4.</p>
                    </section>
                    <section>
                        <h3>🎯 Objetivo Personal</h3>
                        <p>Busco trabajar como desarrolladora en un entorno dinámico y creativo. Mi objetivo es aplicar mis habilidades técnicas y experiencia para crear aplicaciones web innovadoras y eficientes. Aspiro a contribuir al éxito de la empresa implementando soluciones robustas y escalables.</p>
                    </section>
                    <section>
                        <h3>💡 Competencias</h3>
                        <ul>
                            <li>Creatividad</li>
                            <li>Adaptabilidad</li>
                            <li>Pensamiento lógico</li>
                            <li>Colaboración y trabajo en equipo</li>
                            <li>Empatía e inteligencia emocional</li>
                            <li>Planificación y organización</li>
                        </ul>
                    </section>
                    <button class="github-btn" onclick="window.open('https://github.com/Yenni28', '_blank')">Ver mi GitHub</button>
                </div>
            `;
            break;

        case 'cv-es':
            titleEl.textContent = 'Currículum en Español';
            bodyEl.innerHTML = `
                <div class="cv-content">
                    <section>
                        <h3>💼 Experiencia Profesional</h3>
                        <div style="margin-bottom: 20px;">
                            <h4 style="color: #35054b; margin-bottom: 5px;">Ventus Technology | Jr. Software Engineer</h4>
                            <p style="color: #666; font-size: 0.9em;">Home office | 2025 – Septiembre 2025</p>
                            <p style="color: #666; font-size: 0.9em; font-style: italic;">Gitlab - Angular - NestJS – MySQL – Dbeaver</p>
                            <p>Desarrollo de un sistema ERP para la gestión de inventarios de productos. Creación de backend y frontend para órdenes de venta y compra, gestión de catálogos, registros, cancelaciones, inicio de sesión, recuperación de contraseñas y envíos. Creación y administración de la base de datos.</p>
                        </div>
                        <div>
                            <h4 style="color: #35054b; margin-bottom: 5px;">Ventus Technology | Trainee</h4>
                            <p style="color: #666; font-size: 0.9em;">Home office | 2024 – 2025</p>
                            <p style="color: #666; font-size: 0.9em; font-style: italic;">Gitlab – Power BI - Angular</p>
                            <p>Apoyo en la creación de aplicaciones en Power BI y archivos YML para GitLab. Certificación en GitLab. Apoyo en la creación del sitio web de la empresa con Angular.</p>
                        </div>
                    </section>

                    <section>
                        <h3>🛠️ Habilidades Técnicas</h3>
                        <ul class="skills-list">
                            <li>HTML <div class="progress-bar"><div class="progress medio"></div></div></li>
                            <li>CSS <div class="progress-bar"><div class="progress medio"></div></div></li>
                            <li>JavaScript <div class="progress-bar"><div class="progress medio"></div></div></li>
                            <li>TypeScript <div class="progress-bar"><div class="progress bajo"></div></div></li>
                            <li>Node.JS <div class="progress-bar"><div class="progress medio"></div></div></li>
                            <li>React JS + Vite <div class="progress-bar"><div class="progress medio"></div></div></li>
                            <li>Angular <div class="progress-bar"><div class="progress bajo"></div></div></li>
                            <li>NestJS <div class="progress-bar"><div class="progress medio"></div></div></li>
                            <li>Express <div class="progress-bar"><div class="progress bajo"></div></div></li>
                            <li>MySQL <div class="progress-bar"><div class="progress medio"></div></div></li>
                            <li>MongoDB <div class="progress-bar"><div class="progress bajo"></div></div></li>
                            <li>Docker <div class="progress-bar"><div class="progress bajo"></div></div></li>
                            <li>GitHub <div class="progress-bar"><div class="progress medio"></div></div></li>
                            <li>GitLab <div class="progress-bar"><div class="progress medio"></div></div></li>
                            <li>Bootstrap <div class="progress-bar"><div class="progress medio"></div></div></li>
                            <li>Postman <div class="progress-bar"><div class="progress medio"></div></div></li>
                            <li>DBeaver <div class="progress-bar"><div class="progress medio"></div></div></li>
                        </ul>
                    </section>

                    <section>
                        <h3>🎓 Educación</h3>
                        <ul>
                            <li>Ingeniería en Desarrollo de Software | UVEG | 2023 – Presente</li>
                            <li>Desarrollo Full Stack | Boot Camp DEV.F | 2022 – 2023</li>
                        </ul>
                    </section>

                    <section>
                        <h3>🌍 Idiomas</h3>
                        <ul>
                            <li>Español - Nativo</li>
                            <li>Inglés - B1</li>
                        </ul>
                    </section>

                    <button class="github-btn" onclick="window.open('https://github.com/Yenni28', '_blank')">Ver mi GitHub</button>
                </div>
            `;
            break;

        case 'cv-en':
            titleEl.textContent = 'Resume in English';
            bodyEl.innerHTML = `
                <div class="cv-content">
                    <section>
                        <h3>💼 Professional Experience</h3>
                        <div style="margin-bottom: 20px;">
                            <h4 style="color: #35054b; margin-bottom: 5px;">Ventus Technology | Jr. Software Engineer</h4>
                            <p style="color: #666; font-size: 0.9em;">Home office | 2025 – September 2025</p>
                            <p style="color: #666; font-size: 0.9em; font-style: italic;">Gitlab - Angular - NestJS – MySQL – Dbeaver</p>
                            <p>Development of an ERP system for inventory management. Created backend and frontend for sales and purchase orders, catalog management, registrations, cancellations, login, password recovery, and shipping. Created and managed the database.</p>
                        </div>
                        <div>
                            <h4 style="color: #35054b; margin-bottom: 5px;">Ventus Technology | Trainee</h4>
                            <p style="color: #666; font-size: 0.9em;">Home office | 2024 – 2025</p>
                            <p style="color: #666; font-size: 0.9em; font-style: italic;">Gitlab – Power BI - Angular</p>
                            <p>Supported the creation of Power BI apps and YML files for GitLab. Obtained a GitLab certification. Supported the creation of the company's website with Angular.</p>
                        </div>
                    </section>

                    <section>
                        <h3>🛠️ Technical Skills</h3>
                        <ul class="skills-list">
                            <li>HTML <div class="progress-bar"><div class="progress medio"></div></div></li>
                            <li>CSS <div class="progress-bar"><div class="progress medio"></div></div></li>
                            <li>JavaScript <div class="progress-bar"><div class="progress medio"></div></div></li>
                            <li>TypeScript <div class="progress-bar"><div class="progress bajo"></div></div></li>
                            <li>Node.JS <div class="progress-bar"><div class="progress medio"></div></div></li>
                            <li>React JS + Vite <div class="progress-bar"><div class="progress medio"></div></div></li>
                            <li>Angular <div class="progress-bar"><div class="progress bajo"></div></div></li>
                            <li>NestJS <div class="progress-bar"><div class="progress medio"></div></div></li>
                            <li>Express <div class="progress-bar"><div class="progress bajo"></div></div></li>
                            <li>MySQL <div class="progress-bar"><div class="progress medio"></div></div></li>
                            <li>MongoDB <div class="progress-bar"><div class="progress bajo"></div></div></li>
                            <li>Docker <div class="progress-bar"><div class="progress bajo"></div></div></li>
                            <li>GitHub <div class="progress-bar"><div class="progress medio"></div></div></li>
                            <li>GitLab <div class="progress-bar"><div class="progress medio"></div></div></li>
                            <li>Bootstrap <div class="progress-bar"><div class="progress medio"></div></div></li>
                            <li>Postman <div class="progress-bar"><div class="progress medio"></div></div></li>
                            <li>DBeaver <div class="progress-bar"><div class="progress medio"></div></div></li>
                        </ul>
                    </section>

                    <section>
                        <h3>🎓 Education</h3>
                        <ul>
                            <li>Software Development Engineering | UVEG | 2023 – Present</li>
                            <li>Full Stack Development | Boot Camp DEV.F | 2022 – 2023</li>
                        </ul>
                    </section>

                    <section>
                        <h3>🌍 Languages</h3>
                        <ul>
                            <li>Spanish - Native</li>
                            <li>English - B1</li>
                        </ul>
                    </section>

                    <section>
                        <h3>💡 Competencies</h3>
                        <ul>
                            <li>Creativity</li>
                            <li>Adaptability</li>
                            <li>Logical Thinking</li>
                            <li>Collaboration & Teamwork</li>
                            <li>Empathy & Emotional Intelligence</li>
                            <li>Planning & Organization</li>
                        </ul>
                    </section>

                    <button class="github-btn" onclick="window.open('https://github.com/Yenni28', '_blank')">View my GitHub</button>
                </div>
            `;
            break;

        case 'projects':
            titleEl.textContent = 'Mis Proyectos';
            bodyEl.innerHTML = `
                <div class="cv-content">
                    <p style="text-align: center; margin-bottom: 30px; color: #35054b;">Selecciona un proyecto para ver más detalles</p>
                    <div class="projects-grid">
                        <div class="project-card" onclick="showProjectDetail(1)">📁 Sistema ERP</div>
                        <div class="project-card" onclick="showProjectDetail(2)">📁 Trivia de cultura general</div>
                        <div class="project-card" onclick="showProjectDetail(3)">📁 Adivina Naruto</div>
                        <div class="project-card" onclick="showProjectDetail(4)">📁 Manipulación del Dom</div>
                        <div class="project-card" onclick="showProjectDetail(5)">📁 Buscador de Emojis</div>
                    </div>
                    <div id="projectDetail"></div>
                </div>
            `;
            break;
    }
}

function showProjectDetail(projectId) {
    const project = projects[projectId];
    const detailEl = document.getElementById('projectDetail');
    
    let imagesHTML = project.images.map(img => 
        `<img src="${img}" alt="Proyecto ${projectId}">`
    ).join('');

    detailEl.innerHTML = `
        <div class="project-details">
            <h3 style="color: #ff6b35; margin-bottom: 20px;">Proyecto ${projectId}</h3>
            <div class="project-images">${imagesHTML}</div>
            <p style="color: #35054b; line-height: 1.8;">${project.description}</p>
        </div>
    `;
}