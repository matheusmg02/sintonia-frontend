import { Link } from "react-router-dom";

export const Start = () => {
  return (
    <div className="min-h-screen bg-linear-to-br from-blue-800 via-blue-500 to-blue-400 text-center flex flex-col justify-center">
      <main className="flex flex-col gap-8 justify-around">
        <section className="*:text-white grid gap-4 max-w-5xl justify-items-center mt-0 mx-auto">
          <h1 className="text-5xl mb-4">
            Bem-vindo(a) ao <strong>SINTONIA</strong>!
          </h1>
          <p>
            Aqui, aprender é um processo coletivo. O SINTONIA conecta alunos e
            tutores em um ambiente colaborativo, onde o conhecimento é
            construído em conjunto, no seu ritmo e com apoio real.
          </p>
          <p>
            Escolha como você quer fazer parte dessa jornada: aprendendo,
            ensinando ou trocando experiências.
          </p>
        </section>
        <section className="flex justify-center gap-6">
          <Link className="bg-blue-800 text-white hover:bg-blue-700 px-6 py-3 rounded-xl">
            <span>Cadastrar como Aluno</span>
            <p className="text-xs mt-1">Aprenda no seu ritmo</p>
          </Link>
          <Link className="bg-green-600 text-white hover:bg-green-500 px-6 py-3 rounded-xl">
            <span>Cadastrar como Tutor</span>
            <p className="text-xs mt-1">Compartilhe seu conhecimento</p>
          </Link>
        </section>
        <Link className="self-center border text-blue-800 hover:bg-blue-50 px-6 py-3 rounded-xl">
          <span>Entrar</span>
          <p className="text-xs mt-1">Já tenho uma conta</p>
        </Link>
      </main>
    </div>
  );
};
