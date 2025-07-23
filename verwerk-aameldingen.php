<?php
// DATABASE-INSTELLINGEN – pas deze aan!
$host = 'localhost';
$db   = 'ccc_aanmeldingen';     // Database naam
$user = 'db_gebruiker';         // Jouw database gebruiker
$pass = 'db_wachtwoord';        // Jouw database wachtwoord

try {
    // Maak PDO-verbinding
    $pdo = new PDO("mysql:host=$host;dbname=$db;charset=utf8mb4", $user, $pass);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

    // Ontvang formuliergegevens
    $naam       = $_POST['naam'] ?? '';
    $email      = $_POST['email'] ?? '';
    $telefoon   = $_POST['telefoon'] ?? '';
    $leeftijd   = (int) ($_POST['leeftijd'] ?? 0);
    $programma  = $_POST['programma'] ?? '';
    $ervaring   = $_POST['ervaring'] ?? '';
    $opmerkingen = $_POST['opmerkingen'] ?? '';
    $nieuwsbrief = isset($_POST['nieuwsbrief']) ? 1 : 0;
    $privacy     = isset($_POST['privacy']) ? 1 : 0;

    // Controleer verplichte velden
    if (!$naam || !$email || !$telefoon || !$leeftijd || !$programma || !$ervaring || !$privacy) {
        die("Vul alle verplichte velden in.");
    }

    // Voeg gegevens toe aan de database
    $stmt = $pdo->prepare("INSERT INTO aanmeldingen 
        (naam, email, telefoon, leeftijd, programma, ervaring, opmerkingen, nieuwsbrief, privacy_toestemming)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)");
    $stmt->execute([
        $naam, $email, $telefoon, $leeftijd, $programma,
        $ervaring, $opmerkingen, $nieuwsbrief, $privacy
    ]);

    // Redirect naar bedankpagina
    header("Location: bedankt.html");
    exit;

} catch (PDOException $e) {
    echo "Databasefout: " . $e->getMessage();
}
?>
