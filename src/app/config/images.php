<?php

	/*
		MODE

		fit (default value) - image will preserve aspect and always be the same or smaller than given size
		crop - image will be cropped to be exactly the given size
		scale - scale to new format without preserving aspect
	*/

	return [
		// available formats for image resizing
		'formats' => [
			'mini' => ['width' => 75, 'height' => 50 ],
			'thumb' => ['width' => 150, 'height' => 100, 'mode' => 'crop'],
			'gallery-thumb' => ['width' => 200, 'height' => 200, 'mode' => 'crop'],
			'gallery-full' => ['width' => 1920, 'height' => 1080],
			'sponsor' => ['width' => 200, 'height' => 150, 'mode' => 'fit'],
			'view' => ['width' => 1200, 'height' => 800]
		],

		// absolute path to disk where all images are stored, include trailing slash
		'images_disk_path' => '/var/www/html/uploaded_images/',

		// base url for images src, no trailing slash
		'images_url' => 'http://festivalzamecek.loc/uploaded_images',

		'no_image' => 'no-image.jpg',

		'image_not_found' => 'image-not-found.jpg',

		'max_upload_size' => 45 * 1024 * 1024 /* 40MB*/
	];
