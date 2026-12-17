<div id="wrapper">
	<div class="inner">
		<header>
			<p class="secondary-text pretext">
				<small>Zde je archiv fotografií z minulých ročníků festivalu</small>
			</p>

			<a href="<?=$this->url('')?>">
				<div class="link">
					<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">
						<path stroke="currentColor" stroke-width="2" fill="transparent" d="M20 12h-16m6-6-6 6 6 6"></path>
					</svg>
					<div>
						Zpět na hlavní stránku
					</div>
				</div>
				<div class="title-image">
					<h1 class="invisible"><?= $this->getFullPageTitle() ?></h1>
					<img src="img/title.png" />
				</div>
			</a>

			<div class="announce">
				GALERIE
			</div>
		</header>

		<section class="section-galleries-list">
			<?php
				foreach ($galleries as $gallery) {
					$images = $this->z->gallery->loadRandomImages(4, $gallery->ival('gallery_id'));
					?>
						<a href="<?=$this->url('default/default/galerie-detail/'.$gallery->ival('gallery_id'))?>" class="gallery-digest">
							<h3><?=$gallery->val('gallery_name')?></h3>
							<div class="gallery-images">
								<?php
								foreach ($images as $image) {
									?>
										<div class="gallery-image">
											<?php $this->z->images->renderImage($image->val('image_path'), 'gallery-thumb'); ?>
										</div>
									<?php
								}
								?>
							</div>
						</a>
					<?php
				}
			?>
		</section>

		<section id="bottom">
			<a href="<?=$this->url('')?>" class="link">
				<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">
					<path stroke="currentColor" stroke-width="2" fill="transparent" d="M20 12h-16m6-6-6 6 6 6"></path>
				</svg>
				<div>
					Zpět na hlavní stránku
				</div>
			</a>
		</section>
	</div>
</div>
