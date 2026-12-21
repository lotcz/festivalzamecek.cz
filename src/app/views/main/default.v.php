<header class="small-header">
	<div class="inner">
		<a href="<?=$this->url('')?>">
			<img id="header_image" src="<?=$this->url('img/title.png')?>" alt="<?= $this->getFullPageTitle() ?>">
		</a>
	</div>
</header>

<div class="small-header-spacer">
</div>

<?php
	$this->renderPageView();
?>

<footer></footer>
<div class="bottom-overlay"></div>

