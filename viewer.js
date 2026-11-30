// Shared slide viewer. A talk's index.html defines window.SLIDES = [...]
// then loads this file, which mounts the Vue app into #app.
// Optional window.CRIB = "crib.html" adds a speaker-notes button on touch devices.

(function () {
    const slides = window.SLIDES;
    if (!slides) {
        console.error('viewer.js: window.SLIDES not defined. Load your talk\'s slides.js first.');
        return;
    }

    const { createApp, ref } = Vue;

    createApp({
        template: `
            <div class="toolbar">
                <div>
                    <button @click="fitToScreen = !fitToScreen">{{ fitToScreen ? 'Original size' : 'Fit to screen' }}</button>
                    <button @click="previousImage" :disabled="currentImage === 0">Previous</button>
                    <button @click="nextImage" :disabled="currentImage === images.length - 1">Next</button>
                    {{ currentImage + 1 }} of {{ images.length }}
                </div>
                <div>
                    <button @click="firstImage">|&lt;</button>
                    <button @click="lastImage">&gt;|</button>
                </div>
            </div>
            <div class="viewport">
                <div v-if="images[currentImage].substring(0,1)!=='@'">
                    <img :alt="images[currentImage].split('/').pop().split('.')[0]" :class="fitToScreen ? 'fit-to-screen' : 'original-size'" :src="images[currentImage]"><br/>
                </div>
                <div v-else>
                    <iframe :class="fitToScreen ? 'fit-to-screen' : 'original-size'" :src="images[currentImage].substring(1)" height="90%">Page not found</iframe>
                </div>
            </div>
            <a v-if="crib" class="crib-link" :href="crib">Crib</a>
        `,
        setup() {
            const images = slides;
            const fitToScreen = ref(true);
            const search = Number(location.search.substring(1));
            const currentImage = ref(search ? search - 1 : 0);
            function setSearch() {
                if (currentImage.value) {
                    location.search = currentImage.value + 1;
                } else {
                    location.search = '';
                }
            }
            function firstImage() {
                currentImage.value = 0;
                setSearch();
            }
            function previousImage() {
                currentImage.value -= 1;
                setSearch();
            }
            function nextImage() {
                currentImage.value += 1;
                setSearch();
            }
            function lastImage() {
                currentImage.value = images.length - 1;
                setSearch();
            }
            return {
                crib: window.CRIB,
                images,
                currentImage,
                fitToScreen,
                firstImage,
                previousImage,
                nextImage,
                lastImage,
            };
        }
    }).mount('#app');
})();
