<?php

	$gallery_id = z::parseInt($this->getPath(-1));
	$gallery = $this->z->gallery->loadGallery($gallery_id);

	$this->setPageTitle($gallery->val('gallery_name'));
    $this->setData('gallery', $gallery);
    $this->setData('images', $this->z->gallery->loadGalleryImages($gallery_id));
