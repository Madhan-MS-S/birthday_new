$(window).load(function(){
	$('.loading').fadeOut('fast');
	$('.container').fadeIn('fast');
});
$('document').ready(function(){
		var vw;
		$(window).resize(function(){
			 vw = $(window).width()/2;
			$('#b1,#b2,#b3,#b4,#b5,#b6,#b7').stop();
			
			// Check screen size for mobile responsiveness  
			var spacing;
			if ($(window).width() < 480) {
				spacing = 8; // Super tight spacing for small phones (56px total)
			} else if ($(window).width() < 768) {
				spacing = 12; // Medium spacing for tablets (84px total)
			} else {
				spacing = 80; // Normal spacing for desktop (560px total)
			}
			
			$('#b11').animate({top:240, left: vw-(spacing*3)},500);
			$('#b22').animate({top:240, left: vw-(spacing*2)},500);
			$('#b33').animate({top:240, left: vw-spacing},500);
			$('#b44').animate({top:240, left: vw},500);
			$('#b55').animate({top:240, left: vw+spacing},500);
			$('#b66').animate({top:240, left: vw+(spacing*2)},500);
			$('#b77').animate({top:240, left: vw+(spacing*3)},500);
		}).resize(); // Trigger resize on page load

	$('#turn_on').click(function(){
		// Ask for secret number
		var secretNumber = prompt("Enter the secret number to turn on the lights:");
		
		// Check if the secret number is correct (you can change this number)
		if (secretNumber === "02092021") {
			$('#bulb_yellow').addClass('bulb-glow-yellow');
			$('#bulb_red').addClass('bulb-glow-red');
			$('#bulb_blue').addClass('bulb-glow-blue');
			$('#bulb_green').addClass('bulb-glow-green');
			$('#bulb_pink').addClass('bulb-glow-pink');
			$('#bulb_orange').addClass('bulb-glow-orange');
			$('body').addClass('peach');
			$(this).fadeOut('slow').delay(5000).promise().done(function(){
				$('#play').fadeIn('slow');
			});
		} else if (secretNumber === null) {
			// User cancelled the prompt
			return;
		} else {
			// Wrong secret number
			alert("Wrong secret number! Try again.");
		}
	});
	$('#play').click(function(){
		var audio = $('.song')[0];
        audio.play();
        $('#bulb_yellow').addClass('bulb-glow-yellow-after');
		$('#bulb_red').addClass('bulb-glow-red-after');
		$('#bulb_blue').addClass('bulb-glow-blue-after');
		$('#bulb_green').addClass('bulb-glow-green-after');
		$('#bulb_pink').addClass('bulb-glow-pink-after');
		$('#bulb_orange').addClass('bulb-glow-orange-after');
		$('body').css('backgroud-color','#FFF');
		$('body').addClass('peach-after');
		$(this).fadeOut('slow').delay(6000).promise().done(function(){
			$('#bannar_coming').fadeIn('slow');
		});
	});

	$('#bannar_coming').click(function(){
		// Show both banners
		$('img.bannar[src="bday.png"]').show();
		$('img.bannar[src="new_banner.jpg"]').show();
		$('.bannar').addClass('bannar-come');
		$(this).fadeOut('slow').delay(6000).promise().done(function(){
			$('#balloons_flying').fadeIn('slow');
		});
	});

	function loopOne() {
		var randleft = 1000*Math.random();
		var randtop = 500*Math.random();
		$('#b1').animate({left:randleft,bottom:randtop},10000,function(){
			loopOne();
		});
	}
	function loopTwo() {
		var randleft = 1000*Math.random();
		var randtop = 500*Math.random();
		$('#b2').animate({left:randleft,bottom:randtop},10000,function(){
			loopTwo();
		});
	}
	function loopThree() {
		var randleft = 1000*Math.random();
		var randtop = 500*Math.random();
		$('#b3').animate({left:randleft,bottom:randtop},10000,function(){
			loopThree();
		});
	}
	function loopFour() {
		var randleft = 1000*Math.random();
		var randtop = 500*Math.random();
		$('#b4').animate({left:randleft,bottom:randtop},10000,function(){
			loopFour();
		});
	}
	function loopFive() {
		var randleft = 1000*Math.random();
		var randtop = 500*Math.random();
		$('#b5').animate({left:randleft,bottom:randtop},10000,function(){
			loopFive();
		});
	}

	function loopSix() {
		var randleft = 1000*Math.random();
		var randtop = 500*Math.random();
		$('#b6').animate({left:randleft,bottom:randtop},10000,function(){
			loopSix();
		});
	}
	function loopSeven() {
		var randleft = 1000*Math.random();
		var randtop = 500*Math.random();
		$('#b7').animate({left:randleft,bottom:randtop},10000,function(){
			loopSeven();
		});
	}

	$('#balloons_flying').click(function(){
		$('.balloon-border').animate({top:-500},8000);
		$('#b1,#b4,#b5,#b7').addClass('balloons-rotate-behaviour-one');
		$('#b2,#b3,#b6').addClass('balloons-rotate-behaviour-two');
		// $('#b3').addClass('balloons-rotate-behaviour-two');
		// $('#b4').addClass('balloons-rotate-behaviour-one');
		// $('#b5').addClass('balloons-rotate-behaviour-one');
		// $('#b6').addClass('balloons-rotate-behaviour-two');
		// $('#b7').addClass('balloons-rotate-behaviour-one');
		loopOne();
		loopTwo();
		loopThree();
		loopFour();
		loopFive();
		loopSix();
		loopSeven();
		
		$(this).fadeOut('slow').delay(5000).promise().done(function(){
			$('#cake_fadein').fadeIn('slow');
		});
	});	

	$('#cake_fadein').click(function(){
		$('.cake').fadeIn('slow');
		$(this).fadeOut('slow').delay(3000).promise().done(function(){
			$('#light_candle').fadeIn('slow');
		});
	});

	$('#light_candle').click(function(){
		$('.fuego').fadeIn('slow');
		$(this).fadeOut('slow').promise().done(function(){
			$('#blow_candle').fadeIn('slow');
		});
	});

	$('#blow_candle').click(function(){
		// Stop current song
		var currentAudio = $('.song')[0];
		if (currentAudio) {
			currentAudio.pause();
			currentAudio.currentTime = 0;
		}
		
		// Play new song (you can change 'hbd.mp3' to your desired song)
		var newAudio = new Audio('hbday.mp3');
		newAudio.loop = true;
		newAudio.play().catch(function(error) {
			console.log('Audio play failed:', error);
		});
		
		// Blow out the candles (hide fire)
		$('.fuego').fadeOut('slow');
		
		// Continue to next step
		$(this).fadeOut('slow').promise().done(function(){
			$('#wish_message').fadeIn('slow');
		});
	});

		
	$('#wish_message').click(function(){
		// Instead of complex balloon animation, show a simple name display
		$('#b1,#b2,#b3,#b4,#b5,#b6,#b7').hide();
		
		// Create a simple text display that works on all devices
		var nameDisplay = $('<div id="name-display" style="position: fixed; top: 50%; left: 50%; transform: translate(-50%, -50%); z-index: 1000; text-align: center;"><h1 style="color: #ff6b6b; font-family: \'Signika\', sans-serif; font-size: 4em; margin: 0; text-shadow: 3px 3px 6px rgba(0,0,0,0.5); animation: bounce 2s infinite;">SWETHA ❤️</h1><p style="color: #4ecdc4; font-size: 1.5em; margin-top: 10px; font-family: \'Signika\', sans-serif; text-shadow: 2px 2px 4px rgba(0,0,0,0.3);">Happy Birthday!</p></div>');
		
		$('body').append(nameDisplay);
		nameDisplay.hide().fadeIn(1000);
		
		// Auto-hide after 4 seconds and show gallery button
		setTimeout(function(){
			nameDisplay.fadeOut(1000, function(){
				nameDisplay.remove();
				$('#go_to_gallery').fadeIn('slow');
			});
		}, 4000);
		
		$(this).fadeOut('slow');
	});
	
	$('#story').click(function(){
		$(this).fadeOut('slow');
		$('.cake').fadeOut('fast').promise().done(function(){
			$('.message').fadeIn('slow');
		});
		
		var i;

		function msgLoop (i) {
			$("p:nth-child("+i+")").fadeOut('slow').delay(800).promise().done(function(){
			i=i+1;
			$("p:nth-child("+i+")").fadeIn('slow').delay(1000);
			if(i==50){
				$("p:nth-child(49)").fadeOut('slow').promise().done(function () {
					$('.cake').fadeIn('fast');
				});
				
			}
			else{
				msgLoop(i);
			}			

		});
			// body...
		}
		
		msgLoop(0);
		
	});
});




// Photo Gallery Functionality
$('#go_to_gallery').click(function(){
	// Hide all balloons
	$('.balloons').fadeOut('slow');
	$('.balloon-border').fadeOut('slow');
	$('#b1, #b2, #b3, #b4, #b5, #b6, #b7').fadeOut('slow');
	$('#b11, #b22, #b33, #b44, #b55, #b66, #b77').fadeOut('slow');
	
	// Hide other sections
	$('.cake').fadeOut('slow');
	$('.message').fadeOut('slow');
	$('.bannar').fadeOut('slow');
	
	// Hide all bulbs
	$('#bulb_yellow, #bulb_red, #bulb_blue, #bulb_green, #bulb_pink, #bulb_orange').fadeOut('slow');
	
	// Change background
	$('body').css('background-color', '#2c3e50');
	
	// Show photo gallery
	$('#photo-gallery').fadeIn('slow');
	
	// Reveal photos one by one with delay
	revealPhotosSequentially();
	
	$(this).fadeOut('slow');
});

// Photo Slider Variables
var currentPhotoIndex = 1;

var photos = [
	'images/Capture 2021-10-05 18.42.14.JPEG',
	'images/IMG20210902061149.JPEG',
	'images/IMG20211004102450.JPEG',
	'images/IMG20211015103157.JPEG',
	'images/IMG20211114100836.JPEG',
	'images/IMG20221003114852.JPEG',
	'images/IMG20221231100902.JPEG',
	'images/IMG20230408102627.JPEG',
	'images/IMG20230708115930.JPEG',
	'images/IMG20230722101138.JPEG',
	'images/IMG20230902101311.JPEG',
	'images/IMG20231113101721.JPEG',
	'images/IMG20231225101452.JPEG',
	'images/IMG20240511103812.JPEG',
	'images/IMG_0960.jpg',
	'images/IMG_0986.jpg',
	'images/IMG_1018.jpg',
	'images/PicsArt_01-04-04.14.00.PNG',
	'images/Picsart_23-01-01_20-45-49-859.JPEG',
	'images/Snapchat-1495891479.JPEG',
	'images/Snapchat-789082842.JPEG'
];
var totalPhotos = photos.length;

// Initialize Photo Slider
function initPhotoSlider() {
	// Show first photo
	$('#current-photo').attr('src', photos[0]);
	$('#current-photo-num').text(1);
	$('#total-photos').text(totalPhotos);
	
	// Show navigation arrows
	$('#prev-photo, #next-photo').fadeIn('slow');
	
	// Auto-advance photos every 3 seconds
	setInterval(function() {
		nextPhoto();
	}, 3000);
	
	// Show message button after 5 seconds
	setTimeout(function(){
		$('#gallery_message').fadeIn('slow');
	}, 5000);
}

// Navigate to next photo
function nextPhoto() {
	currentPhotoIndex = currentPhotoIndex >= totalPhotos ? 1 : currentPhotoIndex + 1;
	updatePhoto();
}

// Navigate to previous photo
function prevPhoto() {
	currentPhotoIndex = currentPhotoIndex <= 1 ? totalPhotos : currentPhotoIndex - 1;
	updatePhoto();
}

// Update photo display
function updatePhoto() {
	$('#current-photo').fadeOut(200, function() {
		$(this).attr('src', photos[currentPhotoIndex - 1]).fadeIn(200);
	});
	$('#current-photo-num').text(currentPhotoIndex);
	
	// Update dots
	$('.photo-dot').css('background', 'rgba(255,107,107,0.3)').removeClass('active');
	$('.photo-dot[data-photo="' + currentPhotoIndex + '"]').css('background', '#ff6b6b').addClass('active');
}

// Photo Navigation Event Handlers
$('#next-photo').click(nextPhoto);
$('#prev-photo').click(prevPhoto);

// Dot Navigation
$('.photo-dot').click(function() {
	currentPhotoIndex = parseInt($(this).data('photo'));
	updatePhoto();
});

// Reveal photos one by one - REPLACED WITH SLIDER
function revealPhotosSequentially() {
	initPhotoSlider();
}

// Gallery Message Button
$('#gallery_message').click(function(){
	$('#message-modal').fadeIn('slow');
	typeMessage();
});

// Close Modal
$('#close-modal').click(function(){
	$('#message-modal').fadeOut('slow');
	$('#typed-message').empty();
});

// Photo Lightbox Functionality
$('#current-photo').on('click', function(){
	var imageSrc = $(this).attr('src');
	var imageAlt = $(this).attr('alt');
	$('#lightbox-image').attr('src', imageSrc);
	$('#lightbox-image').attr('alt', imageAlt);
	$('#lightbox-modal').fadeIn('fast');
});

// Close lightbox
$('#close-lightbox, #lightbox-modal').click(function(e){
	if (e.target === this) {
		$('#lightbox-modal').fadeOut('fast');
	}
});

// Type message word by word
function typeMessage() {
	var message = "On this day, the stars aligned so bright, To bless the world with your radiant light. Your voice is the song my soul longs to hear, Your touch is the magic that draws me near. In your eyes, I see my forever home, With you, my heart will never roam. Every heartbeat whispers your sweet name, In love’s wild fire, you are the flame. May your dreams soar high like never before . I’ll love you today, tomorrow, and more. 💖 Happy Birthday di Pondatti";
	var words = message.split(' ');
	var index = 0;
	
	$('#typed-message').empty();
	
	function typeNextWord() {
		if (index < words.length) {
			$('#typed-message').append(words[index] + ' ');
			index++;
			setTimeout(typeNextWord, 300); // 300ms delay between words
		}
	}
	
	typeNextWord();
}

//alert('hello');