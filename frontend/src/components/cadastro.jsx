export default function Cadastro(){
    return(
        <div className="d-flex justify-content-center align-items-center min-vh-100 bg-dark">
            <form action="http://localhost:3000/cadastrar" method="post" encType="multipart/form-data"  className="d-flex flex-column gap-1 border rounded-3 p-3 text-white">
                <h1 className="text-center">Cadastro</h1>
                <hr />

                <label htmlFor="nome" className="form-label">Primeiro nome:</label>
                <input type="text" name="nome" className="form-control" placeholder="digite seu nome"/>

                <label htmlFor="email" className="form-label">Email:</label>
                <input type="email" name="email" className="form-control" placeholder="digite seu email"/>

                <label htmlFor="fotoPerfil" className="form-label">Foto de perfil:</label>
                <input type="file" name="fotoPerfil" className="form-control"/>

                <input type="submit" className="btn btn-primary mt-4" />
            </form>
        </div>
    )
}