<!DOCTYPE html>
<html lang="fr">

<head>
    <meta charset="UTF-8">
    <title>Formulaire séparé</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            background: #f0f2f5;
            display: flex;
            justify-content: center;
            align-items: center;
            min-height: 100vh;
            margin: 0;
            padding: 20px;
        }

        section.bart {
            display: flex;
            gap: 20px;
            flex-wrap: wrap;
            /* permet de passer en colonne sur petits écrans */
            justify-content: center;
            align-items: flex-start;
            max-width: 1000px;
        }

        .form-container {
            background: #fff;
            padding: 30px;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
            width: 320px;
            flex: 1 1 300px;
        }

        .form-container h2 {
            text-align: center;
            margin-bottom: 20px;
            color: #333;
        }

        img {
            width: 100%;
            max-width: 400px;
            height: auto;
            /* garde les proportions */
            border-radius: 8px;
        }

        label {
            display: block;
            margin-bottom: 6px;
            font-weight: bold;
            color: #555;
        }

        input {
            width: 100%;
            padding: 10px;
            margin-bottom: 15px;
            border: 1px solid #ccc;
            border-radius: 5px;
        }

        button {
            width: 107%;
            padding: 12px;
            background: #007BFF;
            border: none;
            border-radius: 5px;
            color: #fff;
            font-size: 16px;
            cursor: pointer;
        }

        img {
            width: 100%;
            max-width: 400px;
            height: auto;
            border-radius: 8px;
            transition: transform 0.3s ease;
            /* animation fluide */
        }

        img:hover {
            transform: scale(1.1);
            /* zoom léger */
        }


        button:hover {
            background: #0056b3;
        }

        /* 📱 Responsive : sur petits écrans */
        @media (max-width: 768px) {
            section.bart {
                flex-direction: column;
                /* image au-dessus du formulaire */
                align-items: center;
            }

            .form-container {
                width: 100%;
                max-width: 400px;
            }
        }
    </style>
</head>

<body>
    <section class="bart">
        <div>
            <img src="image/L1 - Copie.jpg" alt="Illustration">
        </div>
        <div class="form-container">
            <h2>Inscription</h2>
            <form action="test.php" method="post">
                <label for="nom">Nom</label>
                <input type="text" id="nom" name="nom" required>

                <label for="email">Email</label>
                <input type="email" id="email" name="email" required>

                <label for="password">Mot de passe</label>
                <input type="password" id="password" name="password" required>

                <button type="submit">Envoyer</button>
            </form>
        </div>
    </section>
</body>

</html>