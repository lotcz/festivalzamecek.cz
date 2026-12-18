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
					<img src="/img/title.png" />
				</div>
			</a>

			<div class="announce">
				<?=$gallery->val('gallery_name')?>
			</div>

		</header>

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
