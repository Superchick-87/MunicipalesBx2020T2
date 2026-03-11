<!DOCTYPE html>
<html>
<head>
	<link href="css/style.css" rel="stylesheet">
	<link href="css/navigation.css" rel="stylesheet">
	<link href="css/tooltips.css" rel="stylesheet">
	<link href="https://fonts.googleapis.com/css?family=Alfa+Slab+One" rel="stylesheet">
	
	<script src="https://cdnjs.cloudflare.com/ajax/libs/d3/5.9.1/d3.min.js"></script>
	<script src="https://code.jquery.com/jquery-1.12.4.js"></script>
	<script src="js/1121_jquery-ui.js"></script>

	<meta name="viewport" content="initial-scale=1.0, user-scalable=yes"/>
	<meta name="viewport" content="width=device-width"/>
	<meta charset="utf-8">

	<title>SudOuest.fr - Infographie Municioales Bordeaux 2020 1er tour</title>
</head>
<body >

<?php
	 // include 'titreLegende.html';
	 include (dirname(__FILE__).'/includes/ddc.php');
	 include (dirname(__FILE__).'/includes/contenu.php');
	echo '
	
		<select id="choix" required onchange="menuDeroulant();">';                 
         	foreach ($choixPartis as $choixPartisSel) {
            	echo '<option value="'.$choixPartisSel.'" id="'.$choixPartisSel.$i.'" required onchange="menuDeroulant();">'.$choixPartisSel.'</option>';
            }

	echo '</select>
			<div class="parent">
				<div id="parti1carte" class="child1 PetitesCartes View1 fadeIn" style="margin:0 auto; display:block">
					<div id="legende1"></div>
					<svg id="carte1" preserveAspectRatio="xMinYMin meet" style="margin-top: 0px;" width="100%" viewBox="15 -20 490 600"></svg>
					
					<p class="chiffre">'.number_format($scores[0],2,',','').'%</p>
					<p class="introcartes">'.$phrasesPartis[0][1].'</p>
					<footer></footer>
				</div>';
			for ($i=2; $i < 6; $i++) { 
				echo '<div id="parti'.$i.'carte" class="child1 child2 PetitesCartes View1 " style="margin:0 auto;display:block">
				<div id="legende'.$i.'"></div>
				<svg id="carte'.$i.'" preserveAspectRatio="xMinYMin meet" style="margin-top: 0px;" width="100%" viewBox="15 -20 490 600"></svg>
				
				<p class="chiffre">'.number_format($scores[$i-1],2,',','').'%</p>
				<p class="introcartes">'.$phrasesPartis[$i-1][1].'</p>
				<footer></footer>
		</div>';
		}
?>
	
</body>
	
    
	<script src="js/cartes.js" type="text/javascript"></script>
	<script>Labstention();</script>
	<script>LR();</script>
	<script>EEV();</script>
	<script>LREM();</script>
	<script>NPA();</script>
	



	<script type="text/javascript">
		function menuDeroulant() {
	        var Menu = document.getElementById('choix').value;
	        console.log(Menu)
       		var parti1carte = document.getElementById('parti1carte');
       		var parti2carte = document.getElementById('parti2carte');
       		var parti3carte = document.getElementById('parti3carte');
       		var parti4carte = document.getElementById('parti4carte');
       		var parti5carte = document.getElementById('parti5carte');

	    if (Menu == 'Abstention') {
        	parti1carte.style.opacity = 1;
        	parti1carte.classList.add("fadeIn");
        	parti2carte.style.opacity = 0;
        	parti2carte.classList.add("fadeOff");
            parti3carte.style.opacity = 0;
            parti3carte.classList.add("fadeOff");
            parti4carte.style.opacity = 0;
            parti4carte.classList.add("fadeOff"); 
            parti5carte.style.opacity = 0;
            parti5carte.classList.add("fadeOff"); 
        }
        if (Menu == 'Nicolas Florian') {
            // setTimeout(() => {  document.getElementById('parti1carte').style.display = "none"; }, 1000);
            parti1carte.style.opacity = 0;
            parti1carte.classList.add("fadeOff");
            parti2carte.style.opacity = 1;
            parti2carte.classList.add("fadeIn");
            parti3carte.style.opacity = 0;
            parti3carte.classList.add("fadeOff");
            parti4carte.style.opacity = 0;
            parti4carte.classList.add("fadeOff");
            parti5carte.style.opacity = 0;
            parti5carte.classList.add("fadeOff"); 
        }
        if (Menu == 'Pierre Hurmic') {
            // setTimeout(() => {  document.getElementById('parti1carte').style.display = "none"; }, 1000);
            parti1carte.style.opacity = 0;
            parti1carte.classList.add("fadeOff");
            parti2carte.style.opacity = 0;
            parti2carte.classList.add("fadeOff");
            parti3carte.style.opacity = 1;
            parti3carte.classList.add("fadeIn");
            parti4carte.style.opacity = 0; 
            parti4carte.classList.add("fadeOff");
            parti5carte.style.opacity = 0;
            parti5carte.classList.add("fadeOff"); 
        }
        if (Menu == 'Thomas Cazenave') {
            // setTimeout(() => {  document.getElementById('parti1carte').style.display = "none"; }, 1000);
            parti1carte.style.opacity = 0;
            parti1carte.classList.add("fadeOff");
            parti2carte.style.opacity = 0;
            parti2carte.classList.add("fadeOff");
            parti3carte.style.opacity = 0;
            parti3carte.classList.add("fadeOff");
            parti4carte.style.opacity = 1;
            parti4carte.classList.add("fadeIn");
            parti5carte.style.opacity = 0;
            parti5carte.classList.add("fadeOff");  
        }
        if (Menu == 'Philippe Poutou') {
            // setTimeout(() => {  document.getElementById('parti1carte').style.display = "none"; }, 1000);
            parti1carte.style.opacity = 0;
            parti1carte.classList.add("fadeOff");
            parti2carte.style.opacity = 0;
            parti2carte.classList.add("fadeOff");
            parti3carte.style.opacity = 0;
            parti3carte.classList.add("fadeOff");
            parti4carte.style.opacity = 0; 
            parti4carte.classList.add("fadeOff");
            parti5carte.style.opacity = 1;
            parti5carte.classList.add("fadeIn");  
        }
       
     }
	</script>

</html>