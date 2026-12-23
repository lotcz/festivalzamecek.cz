class FestivalZamecek {

	bottomElement;

	headerSpacerElement;

	headerElement;

	headerFullHeight = 450;

	headerCollapsedHeight = 55;

	headerImageElement;

	imageFullHeight = 450;

	imageCollapsedHeight = 45;

	headerTopElement;

	headerTopFullHeight = 200;

	headerTopCollapsedHeight = 0;

	headerMiddleElement;

	headerBottomElement;

	headerBottomFullHeight = 200;

	headerBottomCollapsedHeight = 0;

	linkElement= null;

	linkWrapped = false;

	parallaxAnimationActive = false;

	headerAnimationActive = false;

	initHandler;

	updateHandler;

	resizeHandler;

	windowWidth = 0;

	windowHeight = 0;

	constructor() {
		this.initHandler = () => this.init();
		this.updateHandler = () => this.update();
		this.resizeHandler = () => this.resize();
	}

	init() {
		this.windowWidth = window.innerWidth;
		this.windowHeight = window.innerHeight;

		this.bottomElement = document.querySelector('.bottom-overlay');
		this.parallaxAnimationActive = this.bottomElement !== null;

		this.headerSpacerElement = document.getElementById('header_spacer');
		this.headerElement = document.getElementById('big_header');
		this.headerAnimationActive = this.headerSpacerElement !== null && this.headerElement !== null;

		if (this.headerAnimationActive) {
			this.headerMiddleElement = document.getElementById('header_middle');
			this.headerFullHeight = this.headerElement.offsetHeight;
			this.headerImageElement = document.getElementById('header_image');
			this.imageFullHeight = this.headerImageElement.offsetHeight;
			this.headerTopElement = document.getElementById('header_top');
			this.headerTopFullHeight = this.headerTopElement.offsetHeight;
			this.headerBottomElement = document.getElementById('header_bottom');
			this.headerBottomFullHeight = this.headerBottomElement.offsetHeight;

			if (this.imageFullHeight === 0) {
				// call init again when image is loaded
				this.headerImageElement.addEventListener('load', this.initHandler);
				this.headerAnimationActive = false;
			} else {
				this.headerSpacerElement.style.height = `${this.headerFullHeight}px`;
				this.headerElement.style.position = 'fixed';
			}
		}

		if (this.parallaxAnimationActive || this.headerAnimationActive) {
			document.addEventListener('scroll', this.updateHandler);
			window.addEventListener('resize', this.resizeHandler);
			this.update();
		}

	}

	dispose() {
		this.headerSpacerElement.style.height = 'auto'
		this.headerElement.style.position = 'relative';
		this.parallaxAnimationActive = false;
		this.headerAnimationActive = false;
		if (this.headerElement) {
			this.headerElement.style.height = '';
			this.headerElement.style.backgroundColor = '';
		}
		if (this.headerTopElement) {
			this.headerTopElement.style.height = '';
			this.headerTopElement.style.opacity = '';
		}
		if (this.headerImageElement) {
			this.headerImageElement.removeEventListener('load', this.initHandler);
			this.headerImageElement.style.height = '';
			this.headerImageElement.style.left = '';
			this.headerImageElement.style.transform = '';
		}
		if (this.headerBottomElement) {
			this.headerBottomElement.style.height = '';
			this.headerBottomElement.style.opacity = '';
		}
		document.removeEventListener('scroll', this.updateHandler);
		window.removeEventListener('resize', this.resizeHandler);
	}

	resize() {
		// only perform resize if new dimensions differ too much from the old
		// this should prevent repeated resizes on small size changes
		const widthDelta = Math.abs(this.windowWidth - window.innerWidth);
		const heightDelta = Math.abs(this.windowHeight - window.innerHeight);
		if (widthDelta < 50 && heightDelta < 50) return;

		this.dispose();
		setTimeout(this.initHandler, 1);
	}

	updateParallax(scrollTop) {
		const viewHeight = window.innerHeight;
		const contentHeight = document.body.offsetHeight;
		const height = (658 / 1920) *  window.innerWidth;
		this.bottomElement.style.height = `${height}px`;
		const scrollMax = contentHeight - viewHeight;
		const scrollProgress = scrollMax > 0 ? scrollTop / scrollMax : 0;
		this.bottomElement.style.bottom = `-${(1 - scrollProgress) * height}px`;
	}

	lerp(start, end, progress) {
		return start + ((end - start) * progress);
	}

	wrapImage() {
		this.linkElement = z.createElement(this.headerMiddleElement, "a");
		this.linkElement.setAttribute("href", "/");
		this.linkElement.appendChild(this.headerImageElement);
		this.linkWrapped = true;
	}

	unwrapImage() {
		this.headerMiddleElement.appendChild(this.headerImageElement);
		z.destroyElement(this.linkElement);
		this.linkWrapped = false;
	}

	updateLinkWrap(wrapped) {
		if (wrapped && !this.linkWrapped) {
			this.wrapImage();
		} else if (this.linkWrapped && !wrapped) {
			this.unwrapImage();
		}
	}

	updateHeader(scrollTop) {
		const progress = Math.min(1, scrollTop / this.headerFullHeight);
		const opacity = this.lerp(1, 0, progress);
		const bgOpacity = progress > 0.5 ? this.lerp(0, 1, 2 * (progress - 0.5)) : 0;
		const height = this.lerp(this.headerFullHeight, this.headerCollapsedHeight, progress);
		this.headerElement.style.height = `${height}px`;
		this.headerElement.style.backgroundColor = `rgba(225, 166, 170, ${bgOpacity})`;
		const imageHeight = this.lerp(this.imageFullHeight, this.imageCollapsedHeight, progress);
		this.headerImageElement.style.height = `${imageHeight}px`;
		this.headerImageElement.style.left = `${(1-progress)*50}%`;
		this.headerImageElement.style.transform = `translateX(-${(1-progress)*50}%)`;
		const topHeight = this.lerp(this.headerTopFullHeight, this.headerTopCollapsedHeight, progress);
		this.headerTopElement.style.height = `${topHeight}px`;
		this.headerTopElement.style.opacity = opacity;
		const bottomHeight = this.lerp(this.headerBottomFullHeight, this.headerBottomCollapsedHeight, progress);
		this.headerBottomElement.style.height = `${bottomHeight}px`;
		this.headerBottomElement.style.opacity = opacity;
		this.updateLinkWrap(progress >= 1);
	}

	update() {
		const scrollTop = window.scrollY;
		if (this.parallaxAnimationActive) this.updateParallax(scrollTop);
		if (this.headerAnimationActive) this.updateHeader(scrollTop);
	}

}

document.addEventListener(
	'DOMContentLoaded',
	() => {
		const zamecek = new FestivalZamecek();
		zamecek.init();
	}
);
