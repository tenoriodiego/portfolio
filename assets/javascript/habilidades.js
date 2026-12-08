const skills = document.querySelectorAll('.skill-box');
const descricao = document.querySelector('.texto');
const sobreSkill = [
	'<p>Java</p> <br> <p>$> Linguagem principal do meu trabalho desde 2023, em sistemas corporativos, legados e microsserviços.</p> <br>',
	'<p>Spring Boot</p> <br> <p>$> Framework que uso para construir APIs REST e microsserviços, com Spring Security, JWT e Spring Data JPA.</p> <br>',
	'<p>PostgreSQL</p> <br> <p>$> Banco relacional usado nos meus projetos e na sustentação de sistemas, com Flyway para versionamento de schema.</p> <br>',
	'<p>MySQL</p> <br> <p>$> Banco relacional utilizado no sistema de emissão de CT-e e em projetos back-end.</p> <br>',
	'<p>Git</p> <br> <p>$> Controle de versão do meu dia a dia, com branches, commits e revisão de código.</p> <br>',
	'<p>GitHub</p> <br> <p>$> Onde ficam meus projetos, como o TrackFlow, e pipelines de CI/CD com GitHub Actions.</p> <br>',
	'<p>Docker</p> <br> <p>$> Containerização de aplicações e ambientes de teste, incluindo Testcontainers.</p> <br>',
	'<p>APIs REST</p> <br> <p>$> Construção e integração de APIs, com documentação em Swagger/OpenAPI e testes automatizados.</p> <br>'
];

skills.forEach((elemento, index) => {
	elemento.addEventListener('mouseover', () => {
		descricao.innerHTML = sobreSkill[index];
	});
	elemento.addEventListener('mouseout', () => {
		descricao.innerHTML = '$> Aguardando...';
	});
});
