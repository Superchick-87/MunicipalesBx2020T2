//////////////////////////////////////////////////////////
///////////////     EN TETE LES 3    /////////////////////
//////////////////////////////////////////////////////////
function entete(){
	var promises = [
			d3.json('js/maps/villes/Secteurs-Bureaux-vote-Bordeaux-2020.json'),
			d3.csv('datas/MunicipalesBx2020T1.csv')
		]
	
		
		Promise.all(promises).then(function(value){
			var map = value[0]
			var data = value[1]

			map.features.forEach(d=>{
				var result = data.filter(dep => d.properties.code == dep.Code)
				d.properties.name = (result[0] !== undefined) ? (result[0].name) : 'nc'
				d.properties.Code1 = (result[0] !== undefined) ? parseInt(result[0].Code1) : 0
				d.properties.Code2 = (result[0] !== undefined) ? parseInt(result[0].Code2) : 0
				d.properties.Code3 = (result[0] !== undefined) ? parseInt(result[0].Code3) : 0

				d.properties.Candidat1 = (result[0] !== undefined) ? (result[0].Candidat1) : 0
				d.properties.Candidat2 = (result[0] !== undefined) ? (result[0].Candidat2) : 0
				d.properties.Candidat3 = (result[0] !== undefined) ? (result[0].Candidat3) : 0

				d.properties.Pourcentage1 = (result[0] !== undefined) ? parseFloat(result[0].Pourcentage1).toFixed(2) : 0
				d.properties.Pourcentage2 = (result[0] !== undefined) ? parseFloat(result[0].Pourcentage2).toFixed(2) : 0
				d.properties.Pourcentage3 = (result[0] !== undefined) ? parseFloat(result[0].Pourcentage3).toFixed(2) : 0
				
				// d.properties.AbsExp = (result[0] !== undefined) ? parseFloat(result[0].AbsExp).toFixed(2) : 0
				
				// d.properties.name = (result[0] !== undefined) ? (result[0].name) : 'nc'
				// d.properties.AbsExp = (result[0] !== undefined) ? parseFloat(result[0].AbsExp) : 0
				// d.properties.LRExp = (result[0] !== undefined) ? parseFloat(result[0].LRExp) : 0
				// d.properties.EEVExp = (result[0] !== undefined) ? parseFloat(result[0].EEVExp) : 0
				// d.properties.LREMExp = (result[0] !== undefined) ? parseFloat(result[0].LREMExp) : 0
				// d.properties.NPAExp = (result[0] !== undefined) ? parseFloat(result[0].NPAExp) : 0

			// console.log(d.properties.PourcentageVoixExpA)
			// // var toto=2.243
			// // console.log(toto.toFixed(2))
			})
			parseData(map)	
		})

		function parseData(data){
			// console.log(data)

 // PARAMETRES CARTE			
			var projection = d3.geoMercator()
				.center([-0.608956294319931, 44.8366342263508])
          		.scale(250000)
          		.translate([160,400]);
			var geoPath = d3.geoPath().projection(projection)
			// console.log(data)

			var areaScale = d3.scaleQuantile()
				.domain([7682,7657,7681,7653,7100,7000,33])
				.range(['grey','#8a5c06','#7B05AD','#FE2E2E','#FFA500','#1F57FF','#2D962D']);

				// var areaScale = d3.scaleQuantile()
				// .domain([33,7653,7657,7681,7682,7000,7100])
				// .range(['grey','#FE2E2E','orange','#5882fa','#A5DF00','#8a5c06','#7b05ad']);

 			

 			var svg = d3.select("svg"),
				width = +svg.attr("width"),
				height = +svg.attr("height");

			// var zoom = d3.zoom()
			// 	.scaleExtent([1, 40])
			// 	.translateExtent([[-100, -100], [width + 90, height + 100]])
			// 	.on("zoom", zoomed);

 				var text=d3.select('#text')
					.attr('class','introcartes espaceVertical bloctext')
					.text('13 bureaux qui avaient placé le maire sortant en tête au premier tour ont basculé en faveur de Pierre Hurmic.')
				var carte=d3.select('svg#entete')
					.append('g')
					.attr('id', 'carte')
					.selectAll('path')
					.data(data.features)
					.enter()
					.append('path')
					.attr('class','rr')
					.attr('d',geoPath)
					.attr('cursor','pointer')
					.style('fill',d => areaScale(d.properties.Code1))
					// .attr('class','code7657bis')
					// .attr('class',d=>'code'+d.properties.Code1+'bis')
				
					.on('mouseover',(d,i,nodes) => {
						d3.select(nodes[i]).classed('visu2',true)
						div
					        .transition()
					        .duration(200)
					        .style('opacity', 0.9);
					    div
					        .html('<div class="tooltiptitre">'+d.properties.name+'</div>'
					        	+ '<div><span class="puce code'+d.properties.Code1+'"></span><span class="nomcandidat">'+d.properties.Candidat1+' : '+d.properties.Pourcentage1+'%</span></div>'
					        	+ '<div><span class="puce code'+d.properties.Code2+'"></span><span class="nomcandidat">'+d.properties.Candidat2+' : '+d.properties.Pourcentage2+'%</span></div>'
					        	+ '<div><span class="puce code'+d.properties.Code3+'"></span><span class="nomcandidat">'+d.properties.Candidat3+' : '+d.properties.Pourcentage3+'%</span></div>')

					        // 	.html('<span class="tooltiptitre">'+d.properties.name+ '</span><br/>'
				        	
				        	// + '<div><span class="puce codeLR"></span><span>Les Républicains : '+d.properties.LRExp+'%</span></div>'
				        	// + '<div><span class="puce codeEELV"></span><span>Europe Ecologie : '+d.properties.EEVExp+'%</span></div>'
				        	// + '<div><span class="puce codeLREM"></span><span>LREM : '+d.properties.LREMExp+'%</span></div>'
				        	// + '<div><span class="puce codeNPA"></span><span>NPA : '+d.properties.NPAExp+'%</span></div>')


					        // .style('left', d3.event.pageX + 'px')
					        // .style('top', d3.event.pageY - 28 + 'px');
					})
					.on('mouseout',(d,i,nodes) => {
						d3.select(nodes[i]).classed('visu2',false)
						div
					        .transition()
					        .duration(500)
					        .style('opacity', 0);
					})

				// 	svg.call(zoom);
				// function zoomed() {
				//   carte.attr("transform", d3.event.transform);
				//   // gX.call(xAxis.scale(d3.event.transform.rescaleX(x)));
				//   // gY.call(yAxis.scale(d3.event.transform.rescaleY(y)));
				// }		
			
	// TOOL TIPS
					const div = d3
					  .select('body')
					  .append('div')
					  .attr('class', 'tooltip')
					  .style('opacity', 0);

					var th=d3.selectAll('path')	
					d3.html("hach.svg", loadSVG);
        
			        function loadSVG(svgData) {
			          d3.selectAll("path").each(function() {
			            var pathParent = this;
			            
			            d3.select(svgData).selectAll("polygon").each(function() {
			              pathParent.appendChild(this.cloneNode(true));
			            });
			          });
			          
			          d3.selectAll("path")
			          .style("fill", "black")
			              // .style("stroke", "black").style("stroke-width", "2px");
			        };


		    //////////////////////////////////
		    //////  NAVIGATION CARTE  ////////
		    //////////////////////////////////
		    var Group = ["Partis en tête", "En 2ème position", "En 3ème position"]
 			var toto = d3.select('#parti1')
			.append('select')
			toto
			.selectAll('myOptions') // Next 4 lines add 6 options = 6 colors
 			.data(Group)
  			.enter()
			.append('option')
  			.attr("value", function (d) { return d; })
  			.text(function (d) { return d; }) // text showed in the menu
	  

		// When the button is changed, run the updateChart function
			toto.on("change", function(d) {

	    	// recover the option that has been chosen
		    	var selectedOption = d3.select(this).property("value");
		    	var parti1 = document.getElementById("parti1");
		    	console.log(parti1)
			    	if (selectedOption=='Partis en tête') {
			    	carte
			    	.transition()
			    	.duration(1000)
			    	.style('fill',d => areaScale(d.properties.Code1))
			    	text
			    	.text('13 bureaux qui avaient placé le maire sortant en tête au premier tour ont basculé en faveur de Pierre Hurmic.')
			    	}
			    	if (selectedOption=='En 2ème position') {
			    	carte
			    	.transition()
			    	.duration(1000)
			    	.style('fill',d => areaScale(d.properties.Code2))
			    	text
			    	.text('Philippe Poutou a obtenu la deuxième position dans les bureaux Menuts et André Meunier.')
			    	}
			    	if (selectedOption=='En 3ème position') {
			    	carte
			    	.transition()
			    	.duration(1000)
			    	.style('fill',d => areaScale(d.properties.Code3))
			    	text
			    	.text('Contrairement à Nicolas Florian, aucun bureau n\'a placé Pierre Hurmic en troisième position ce dimanche.')
			    	}
			})
			// d3.select('#button1')
			// 	.append('button')
			// 	.text('Partis en tête')
			// 	.on('click', changeParti1)

			// d3.select('#button2')
			// 	.append('button')
			// 	.text('En 2ème position')
			// 	.on('click', changeParti2)

			// d3.select('#button3')
			// 	.append('button')
			// 	.text('En 3ème position')
			// 	.on('click', changeParti3)

			// function changeParti1(){
			// 	carte
			// 		.transition()
			// 		.duration(300)
			// 		// .attr('class',d=>'code'+d.properties.Code1+'bis')
			// 		.style('fill',d => areaScale(d.properties.Code1))
			// 		d3.select('#button1')
			// 		.style('opacity',0.5)
			// 		d3.select('#button2')
			// 		.style('opacity',1)
			// 		d3.select('#button3')
			// 		.style('opacity',1)		
			// }

			// function changeParti2(){
			// 	carte
			// 		.transition()
			// 		.duration(300)
			// 		// .attr('class',d=>'code'+d.properties.Code2+'bis')
			// 		.style('fill',d => areaScale(d.properties.Code2))
			// 		d3.select('#button1')
			// 		.style('opacity',1)
			// 		d3.select('#button2')
			// 		.style('opacity',0.5)
			// 		d3.select('#button3')
			// 		.style('opacity',1)		
			// }

			// function changeParti3(){
			// 	carte
			// 		.transition()
			// 		.duration(300)
			// 		// .attr('class',d=>'code'+d.properties.Code3+'bis')
			// 		.style('fill',d => areaScale(d.properties.Code3))
			// 		d3.select('#button1')
			// 		.style('opacity',1)
			// 		d3.select('#button2')
			// 		.style('opacity',1)
			// 		d3.select('#button3')
			// 		.style('opacity',0.5)		
			// }
		}
}
//////////////////////////////////////////////////////////
///////////////      ABSTENTION      /////////////////////
//////////////////////////////////////////////////////////
function Labstention(){
	
	var promises = [
			d3.json('js/maps/villes/Secteurs-Bureaux-vote-Bordeaux-2020.json'),
			d3.csv('datas/MunicipalesBx2020T1.csv')
		]

		Promise.all(promises).then(function(value){
			var map = value[0]
			var data = value[1]

			map.features.forEach(d=>{
				var result = data.filter(dep => d.properties.code == dep.Code)
				d.properties.name = (result[0] !== undefined) ? (result[0].name) : 'nc'
				d.properties.AbsExp = (result[0] !== undefined) ? parseFloat(result[0].AbsExp) : 0
				console.log(result)
			})
			parseData(map)	
		})

		function parseData(data){
			// console.log(data)
 // PARAMETRES CARTE
			var projection = d3.geoMercator()
				.center([-0.608956294319931, 44.8366342263508])
          		.scale(250000)
          		.translate([160,400]);

			var geoPath = d3.geoPath().projection(projection)
			var min = Math.round(d3.min(data.features, d => d.properties.AbsExp))
			var max = Math.round(d3.max(data.features, d => d.properties.AbsExp))
			var mean = Math.round(d3.mean(data.features, d => d.properties.AbsExp))

			// console.log(min*2,max)

			var areaScale = d3.scaleLinear()
				.domain([min,max])
				.range(['#8D7E77','#2D1500']);

 //CARTE
				d3.select('svg#carte1')
				.append('g')
				.attr('id','carteLabstention')
				.selectAll('path')
				.data(data.features)
				.enter()
				.append('path')
				.attr('d',geoPath)
				.attr('cursor','pointer')
				.style('fill',d => areaScale(d.properties.AbsExp))
				// .on('click',(d,i,nodes) => {
				// 	d3.select(nodes[i]).classed('visu2',true)
				// 	div
				//         .transition()
				//         .duration(200)
				//         .style('opacity', 1);
				//     div
				//         .html('<span class="tooltiptitre">'+d.properties.name+ '</span><br/>'
				//         	+ '<span style="display:block;">Abstention : '+d.properties.AbsExp+'%</span>'
				//         	+ '<span style="display:block;">Les Républicains : '+d.properties.LRExp+'%</span>'
				//         	+ '<span style="display:block;">Europe Ecologie : '+d.properties.LRExp+'%</span>'
				//         	+ '<span style="display:block;">La République en Marche : '+d.properties.LRExp+'%</span>'
				//         	+ '<span style="display:block;">NPA : '+d.properties.LRExp+'%</span>')
				// })


 //LEGENDE
		    var width = 320,
		        height = 40;

		    var svg = d3.select("div#legende1")
		        .append("svg")
		        .attr("width", width)
		        .attr("height", height)
		        .attr("preserveAspectRatio", "xMinYMin meet")
	        	.attr("viewBox", "-70 -10 480 60")
		        .attr("id",'echelleabs');

			var scale = d3.scaleQuantile()
                .domain([min,mean,max])
                .range([-108,0,92]);

		    // Add scales to axis
		    var x_axis = d3.axisTop()
                   .scale(scale);

		    //Append group and insert axis
		    svg.append("g")
		       .attr("transform","translate(158, 20)")
		       .attr("id",'graduationLegende')
		       .call(x_axis);


			var text = d3.select('svg#graduationLegende')
				svg.append("text")
				.attr('transform', 'translate(263, 13)')
				.attr('class','tick')
				.text('%');

 //COLORBAR
			var colors = d3.scaleLinear()
			   	.domain([0,10,100])
			    .range(['#8D7E77','#2D1500']);

		    var legend = svg.append('g')
                .attr('transform', 'translate(40, 10)')
                .attr('id', 'CouleurLegend');
            
            legend.selectAll('.colorbar')
                .data(d3.range(10))
               	.enter()
				.append("rect")
				.attr("y", 10)
				.attr("height", 25)
				.attr("x", (d,i)=>10 + i*20)
				.attr("width", 25)
				.attr("fill", d=>colors(d));



  
 // console.log(colors1)

		
		

			// TOOL TIPS
			const div = d3
			  .select('body')
			  .append('div')
			  .attr('class', 'tooltip')
			  .style('opacity', 0);

	    };
}

//////////////////////////////////////////////////////////
///////////////////      LR      /////////////////////////
//////////////////////////////////////////////////////////
function LR(){
	var promises = [
			d3.json('js/maps/villes/Secteurs-Bureaux-vote-Bordeaux-2020.json'),
			d3.csv('datas/MunicipalesBx2020T1.csv')
		]

		Promise.all(promises).then(function(value){
			var map = value[0]
			var data = value[1]

			map.features.forEach(d=>{
				var result = data.filter(dep => d.properties.code == dep.Code)
				d.properties.name = (result[0] !== undefined) ? (result[0].name) : 'nc'
				d.properties.AbsExp = (result[0] !== undefined) ? parseFloat(result[0].AbsExp) : 0
				d.properties.LRExp = (result[0] !== undefined) ? parseFloat(result[0].LRExp) : 0
				d.properties.EEVExp = (result[0] !== undefined) ? parseFloat(result[0].EEVExp) : 0
				
				console.log(result)
			})
			parseData(map)	
		})

		function parseData(data){
			// console.log(data)
 // PARAMETRES CARTE
			var projection = d3.geoMercator()
				.center([-0.608956294319931, 44.8366342263508])
          		.scale(250000)
          		.translate([160,400]);

			var geoPath = d3.geoPath().projection(projection)
			var min = Math.round(d3.min(data.features, d => d.properties.LRExp))
			var max = Math.round(d3.max(data.features, d => d.properties.LRExp))
			var mean = Math.round(d3.mean(data.features, d => d.properties.LRExp))

			var areaScale = d3.scaleLinear()
				.domain([min,max])
				.range(['white','#0040FF']);
 //CARTE
			d3.select('svg#carte2')
				.append('g')
				.attr('id','carteLR')
				.selectAll('path')
				.data(data.features)
				.enter()
				.append('path')
				.attr('d',geoPath)
				.attr('cursor','pointer')
				.attr('class','contour')
				.style('fill',d => areaScale(d.properties.LRExp))

				// .on('click',(d,i,nodes) => {
				// 	d3.select(nodes[i]).classed('visu2',true)
				// 	div
				//         .transition()
				//         .duration(200)
				//         .style('opacity', 1);
				//     div
				//         .html('<span class="tooltiptitre">'+d.properties.name+ '</span><br/>'
				//         	+ '<span style="display:block;">Abstention : '+d.properties.AbsExp+'%</span>'
				//         	+ '<span style="display:block;">Les Républicains : '+d.properties.LRExp+'%</span>'
				//         	+ '<span style="display:block;">Europe Ecologie : '+d.properties.EEVExp+'%</span>'
				//         	+ '<span style="display:block;">La République en Marche : '+d.properties.LRExp+'%</span>'
				//         	+ '<span style="display:block;">NPA : '+d.properties.LRExp+'%</span>')
				// })

 //LEGENDE
		    var width = 320,
		        height = 40;

		    var svg = d3.select("div#legende2")
		        .append("svg")
		        .attr("width", width)
		        .attr("height", height)
		        .attr("preserveAspectRatio", "xMinYMin meet")
	        	.attr("viewBox", "-70 -10 480 60")
	        	.attr("id",'echellelr');

			var scale = d3.scaleQuantile()
                .domain([min,mean,max])
                .range([-108,0,92]);

		    // Add scales to axis
		    var x_axis = d3.axisTop()
                   .scale(scale);

		    //Append group and insert axis
		    svg.append("g")
		       .attr("transform","translate(158, 20)")
		       .attr("id",'graduationLegende')
		       .call(x_axis);

		    var text = d3.select('svg#graduationLegende')
				svg.append("text")
				.attr('transform', 'translate(263, 13)')
				.attr('class','tick')
				.text('%');

 //COLORBAR
			var colors = d3.scaleLinear()
			   	.domain([0,10,100])
			    .range(['white','#0040FF']);
		    var legend = svg.append('g')
                .attr('transform', 'translate(40, 10)')
                .attr('id', 'CouleurLegend');
            
            legend.selectAll('.colorbar')
                .data(d3.range(10))
               	.enter()
				.append("rect")
				.attr("y", 10)
				.attr("height", 25)
				.attr("x", (d,i)=>10 + i*20)
				.attr("width", 25)
				.attr("fill", d=>colors(d));

			// TOOL TIPS
			const div = d3
			  .select('body')
			  .append('div')
			  .attr('class', 'tooltip')
			  .style('opacity', 0);

	    };
}
//////////////////////////////////////////////////////////
///////////////////      EEV      ////////////////////////
//////////////////////////////////////////////////////////
function EEV(){
	var promises = [
			d3.json('js/maps/villes/Secteurs-Bureaux-vote-Bordeaux-2020.json'),
			d3.csv('datas/MunicipalesBx2020T1.csv')
		]

		Promise.all(promises).then(function(value){
			var map = value[0]
			var data = value[1]

			map.features.forEach(d=>{
				var result = data.filter(dep => d.properties.code == dep.Code)
				d.properties.name = (result[0] !== undefined) ? (result[0].name) : 'nc'
				d.properties.AbsExp = (result[0] !== undefined) ? parseFloat(result[0].AbsExp) : 0
				d.properties.LRExp = (result[0] !== undefined) ? parseFloat(result[0].LRExp) : 0
				d.properties.EEVExp = (result[0] !== undefined) ? parseFloat(result[0].EEVExp) : 0
				d.properties.LREMExp = (result[0] !== undefined) ? parseFloat(result[0].LREMExp) : 0
				console.log(result)
			})
			parseData(map)	
		})

		function parseData(data){
			// console.log(data)
 // PARAMETRES CARTE
			var projection = d3.geoMercator()
				.center([-0.608956294319931, 44.8366342263508])
          		.scale(250000)
          		.translate([160,400]);

			var geoPath = d3.geoPath().projection(projection)
			var min = Math.round(d3.min(data.features, d => d.properties.EEVExp))
			var max = Math.round(d3.max(data.features, d => d.properties.EEVExp))
			var mean = Math.round(d3.mean(data.features, d => d.properties.EEVExp))

			var areaScale = d3.scaleLinear()
				.domain([min,max])
				.range(['white','green']);
 //CARTE
			d3.select('svg#carte3')
				.append('g')
				.attr('id','carteEEV')
				.selectAll('path')
				.data(data.features)
				.enter()
				.append('path')
				.attr('d',geoPath)
				.attr('cursor','pointer')
				.attr('class','contour')
				.style('fill',d => areaScale(d.properties.EEVExp))

				// .on('click',(d,i,nodes) => {
				// 	d3.select(nodes[i]).classed('visu2',true)
				// 	div
				//         .transition()
				//         .duration(200)
				//         .style('opacity', 1);
				//     div
				//         .html('<span class="tooltiptitre">'+d.properties.name+ '</span><br/>'
				//         	+ '<span style="display:block;">Abstention : '+d.properties.AbsExp+'%</span>'
				//         	+ '<span style="display:block;">Les Républicains : '+d.properties.LRExp+'%</span>'
				//         	+ '<span style="display:block;">Europe Ecologie : '+d.properties.LRExp+'%</span>'
				//         	+ '<span style="display:block;">La République en Marche : '+d.properties.LRExp+'%</span>'
				//         	+ '<span style="display:block;">NPA : '+d.properties.LRExp+'%</span>')
				// })

 //LEGENDE
		    var width = 320,
		        height = 40;

		    var svg = d3.select("div#legende3")
		        .append("svg")
		        .attr("width", width)
		        .attr("height", height)
		        .attr("preserveAspectRatio", "xMinYMin meet")
	        	.attr("viewBox", "-70 -10 480 60")
	        	.attr("id",'echelleEev');

			var scale = d3.scaleQuantile()
                .domain([min,mean,max])
                .range([-108,0,92]);

		    // Add scales to axis
		    var x_axis = d3.axisTop()
                   .scale(scale);

		    //Append group and insert axis
		    svg.append("g")
		       .attr("transform","translate(158, 20)")
		       .attr("id",'graduationLegendeEev')
		       .call(x_axis);

		    var text = d3.select('svg#graduationLegende')
				svg.append("text")
				.attr('transform', 'translate(263, 13)')
				.attr('class','tick')
				.text('%');

 //COLORBAR
			var colors = d3.scaleLinear()
			   	.domain([0,10,100])
			    .range(['white','green']);
		    var legend = svg.append('g')
                .attr('transform', 'translate(40, 10)')
                .attr('id', 'CouleurLegendEev');
            
            legend.selectAll('.colorbar')
                .data(d3.range(10))
               	.enter()
				.append("rect")
				.attr("y", 10)
				.attr("height", 25)
				.attr("x", (d,i)=>10 + i*20)
				.attr("width", 25)
				.attr("fill", d=>colors(d));

			// TOOL TIPS
			const div = d3
			  .select('body')
			  .append('div')
			  .attr('class', 'tooltip')
			  .style('opacity', 0);

	    };
}
//////////////////////////////////////////////////////////
///////////////////      LREM      ////////////////////////
//////////////////////////////////////////////////////////
function LREM(){
	var promises = [
			d3.json('js/maps/villes/Secteurs-Bureaux-vote-Bordeaux-2020.json'),
			d3.csv('datas/MunicipalesBx2020T1.csv')
		]

		Promise.all(promises).then(function(value){
			var map = value[0]
			var data = value[1]

			map.features.forEach(d=>{
				var result = data.filter(dep => d.properties.code == dep.Code)
				d.properties.name = (result[0] !== undefined) ? (result[0].name) : 'nc'
				d.properties.AbsExp = (result[0] !== undefined) ? parseFloat(result[0].AbsExp) : 0
				d.properties.LRExp = (result[0] !== undefined) ? parseFloat(result[0].LRExp) : 0
				d.properties.EEVExp = (result[0] !== undefined) ? parseFloat(result[0].EEVExp) : 0
				d.properties.LREMExp = (result[0] !== undefined) ? parseFloat(result[0].LREMExp) : 0
				console.log(result)
			})
			parseData(map)	
		})

		function parseData(data){
			// console.log(data)
 // PARAMETRES CARTE
			var projection = d3.geoMercator()
				.center([-0.608956294319931, 44.8366342263508])
          		.scale(250000)
          		.translate([160,400]);

			var geoPath = d3.geoPath().projection(projection)
			var min = Math.round(d3.min(data.features, d => d.properties.LREMExp))
			var max = Math.round(d3.max(data.features, d => d.properties.LREMExp))
			var mean = Math.round(d3.mean(data.features, d => d.properties.LREMExp))

			var areaScale = d3.scaleLinear()
				.domain([min,max])
				.range(['white','orange']);
 //CARTE
			d3.select('svg#carte4')
				.append('g')
				.attr('id','carteLREM')
				.selectAll('path')
				.data(data.features)
				.enter()
				.append('path')
				.attr('d',geoPath)
				.attr('cursor','pointer')
				.attr('class','contour')
				.style('fill',d => areaScale(d.properties.LREMExp))

				// .on('click',(d,i,nodes) => {
				// 	d3.select(nodes[i]).classed('visu2',true)
				// 	div
				//         .transition()
				//         .duration(200)
				//         .style('opacity', 1);
				//     div
				//         .html('<span class="tooltiptitre">'+d.properties.name+ '</span><br/>'
				//         	+ '<span style="display:block;">Abstention : '+d.properties.AbsExp+'%</span>'
				//         	+ '<span style="display:block;">Les Républicains : '+d.properties.LRExp+'%</span>'
				//         	+ '<span style="display:block;">Europe Ecologie : '+d.properties.EEVExp+'%</span>'
				//         	+ '<span style="display:block;">La République en Marche : '+d.properties.LREMExp+'%</span>'
				//         	+ '<span style="display:block;">NPA : '+d.properties.LRExp+'%</span>')
				// })

 //LEGENDE
		    var width = 320,
		        height = 40;

		    var svg = d3.select("div#legende4")
		        .append("svg")
		        .attr("width", width)
		        .attr("height", height)
		        .attr("preserveAspectRatio", "xMinYMin meet")
	        	.attr("viewBox", "-70 -10 480 60")
	        	.attr("id",'echelleEev');

			var scale = d3.scaleQuantile()
                .domain([min,mean,max])
                .range([-108,0,92]);

		    // Add scales to axis
		    var x_axis = d3.axisTop()
                   .scale(scale);

		    //Append group and insert axis
		    svg.append("g")
		       .attr("transform","translate(158, 20)")
		       .attr("id",'graduationLegendeLrem')
		       .call(x_axis);

			var text = d3.select('svg#graduationLegende')
				svg.append("text")
				.attr('transform', 'translate(263, 13)')
				.attr('class','tick')
				.text('%');

 //COLORBAR
			var colors = d3.scaleLinear()
			   	.domain([0,10,100])
			    .range(['white','orange']);
		    var legend = svg.append('g')
                .attr('transform', 'translate(40, 10)')
                .attr('id', 'CouleurLegendEev');
            
            legend.selectAll('.colorbar')
                .data(d3.range(10))
               	.enter()
				.append("rect")
				.attr("y", 10)
				.attr("height", 25)
				.attr("x", (d,i)=>10 + i*20)
				.attr("width", 25)
				.attr("fill", d=>colors(d));

			// TOOL TIPS
			const div = d3
			  .select('body')
			  .append('div')
			  .attr('class', 'tooltip')
			  .style('opacity', 0);

	    };
}
//////////////////////////////////////////////////////////
///////////////////      NPA      ////////////////////////
//////////////////////////////////////////////////////////
function NPA(){
	var promises = [
			d3.json('js/maps/villes/Secteurs-Bureaux-vote-Bordeaux-2020.json'),
			d3.csv('datas/MunicipalesBx2020T1.csv')
		]

		Promise.all(promises).then(function(value){
			var map = value[0]
			var data = value[1]

			map.features.forEach(d=>{
				var result = data.filter(dep => d.properties.code == dep.Code)
				d.properties.name = (result[0] !== undefined) ? (result[0].name) : 'nc'
				d.properties.AbsExp = (result[0] !== undefined) ? parseFloat(result[0].AbsExp) : 0
				d.properties.LRExp = (result[0] !== undefined) ? parseFloat(result[0].LRExp) : 0
				d.properties.EEVExp = (result[0] !== undefined) ? parseFloat(result[0].EEVExp) : 0
				d.properties.LREMExp = (result[0] !== undefined) ? parseFloat(result[0].LREMExp) : 0
				d.properties.NPAExp = (result[0] !== undefined) ? parseFloat(result[0].NPAExp) : 0
				console.log(result)
			})
			parseData(map)	
		})

		function parseData(data){
			// console.log(data)
 // PARAMETRES CARTE
			var projection = d3.geoMercator()
				.center([-0.608956294319931, 44.8366342263508])
          		.scale(250000)
          		.translate([160,400]);

			var geoPath = d3.geoPath().projection(projection)
			var min = Math.round(d3.min(data.features, d => d.properties.NPAExp))
			var max = Math.round(d3.max(data.features, d => d.properties.NPAExp))
			var mean = Math.round(d3.mean(data.features, d => d.properties.NPAExp))

			var areaScale = d3.scaleLinear()
				.domain([min,max])
				.range(['white','red']);
 //CARTE
			d3.select('svg#carte5')
				.append('g')
				.attr('id','carteNPA')
				.selectAll('path')
				.data(data.features)
				.enter()
				.append('path')
				.attr('d',geoPath)
				.attr('cursor','pointer')
				.attr('class','contour')
				.style('fill',d => areaScale(d.properties.NPAExp))

				.on('mouseover',(d,i,nodes) => {
					d3.select(nodes[i]).classed('visu2',true)
					div
				        .transition()
				        .duration(200)
				        .style('opacity', 1);
				    div
				        .html('<span class="tooltiptitre">'+d.properties.name+ '</span><br/>'
				        	+ '<div><span class="puce codeABS"></span><span>Abstention : '+d.properties.AbsExp+'%</span></div>'
				        	+ '<div><span class="puce codeLR"></span><span>Florian : '+d.properties.LRExp+'%</span></div>'
				        	+ '<div><span class="puce codeEELV"></span><span>Hurmic : '+d.properties.EEVExp+'%</span></div>'
				        	// + '<div><span class="puce codeLREM"></span><span>LREM : '+d.properties.LREMExp+'%</span></div>'
				        	+ '<div><span class="puce codeNPA"></span><span>Poutou : '+d.properties.NPAExp+'%</span></div>')
				// .style('left', d3.event.pageX + 'px')
				// 	        .style('top', d3.event.pageY - 28 + 'px');
				})
				.on('mouseout',(d,i,nodes) => {
						d3.select(nodes[i]).classed('visu2',false)
						div
					        .transition()
					        .duration(500)
					        .style('opacity', 0);
					})

 //LEGENDE
		    var width = 320,
		        height = 40;

		    var svg = d3.select("div#legende5")
		        .append("svg")
		        .attr("width", width)
		        .attr("height", height)
		        .attr("preserveAspectRatio", "xMinYMin meet")
	        	.attr("viewBox", "-70 -10 480 60")
	        	.attr("id",'echelleEev');

			var scale = d3.scaleQuantile()
                .domain([min,mean,max])
                .range([-108,0,92]);

		    // Add scales to axis
		    var x_axis = d3.axisTop()
                   .scale(scale);

		    //Append group and insert axis
		    svg.append("g")
		       .attr("transform","translate(158, 20)")
		       .attr("id",'graduationLegendeLrem')
		       .call(x_axis);

			var text = d3.select('svg#graduationLegende')
				svg.append("text")
				.attr('transform', 'translate(263, 13)')
				.attr('class','tick')
				.text('%');

 //COLORBAR
			var colors = d3.scaleLinear()
			   	.domain([0,10,100])
			    .range(['white','red']);
		    var legend = svg.append('g')
                .attr('transform', 'translate(40, 10)')
                .attr('id', 'CouleurLegendNpa');
            
            legend.selectAll('.colorbar')
                .data(d3.range(10))
               	.enter()
				.append("rect")
				.attr("y", 10)
				.attr("height", 25)
				.attr("x", (d,i)=>10 + i*20)
				.attr("width", 25)
				.attr("fill", d=>colors(d));

			
			// TOOL TIPS
			const div = d3
			  .select('body')
			  .append('div')
			  .attr('class', 'tooltip')
			  .style('opacity', 0);
	    };
}


