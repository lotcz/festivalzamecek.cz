<div id="wrapper">
	<div class="inner">

		<h2 class="section-header"><?=$gallery->val('gallery_name')?></h2>

		<section class="section-gallery-detail">
			<?php
				$this->z->gallery->renderImages($images, 'gallery-thumb', 'gallery-full', true, false);
			?>
		</section>

		<section id="bottom">
			<a href="<?=$this->url('galerie')?>" class="link">
				<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">
					<path stroke="currentColor" stroke-width="2" fill="transparent" d="M20 12h-16m6-6-6 6 6 6"></path>
				</svg>
				<div>
					Zpět na přehled galerií
				</div>
			</a>
		</section>
	</div>
</div>
