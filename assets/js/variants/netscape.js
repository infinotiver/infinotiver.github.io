
const BADGES = [
    ['best_viewed_with_open_eyes.gif', 'Best viewed with open eyes'],
    ['best_viewed_with_monitor.gif', 'Best viewed with monitor'],
    ['built_with_microsoft_notepad.gif', 'Built with Microsoft Notepad'],
    ['anybrowser.gif', 'Viewable with any browser'],
    ['archlinux.gif', 'Arch Linux'],
    ['7zip.gif', '7-Zip'],
    ['bitwarden.gif', 'Bitwarden'],
    ['blender_get.gif', 'Get Blender'],
    ['moz2.gif', 'Mozilla'],

    ['catscape2.gif', 'Catscape'],
    ['catp0rtal.gif', 'Cat portal'],
    ['autocat.gif', 'Autocat'],

    ['caramelldansen.gif', 'Caramelldansen'],
    ['beecage.gif', 'Bee cage'],
    ['bandwith_conservation_society.gif', 'Bandwidth Conservation Society'],
    ['1kb.gif', '1 KB'],
    ['area-51.gif', 'Area 51'],
    ['arcadevirus_av4.gif', 'Arcade virus'],
    ['3dfx_banner.gif', '3dfx'],
    ['anticodeandrun.gif', 'Anti code and run'],
    ['bootleg.gif', 'Bootleg'],
];

export function init() {
    const footerTop = document.querySelector('.site-footer .footer-top');
    if (!footerTop || document.querySelector('.ns-badges')) return;

    const badges = document.createElement('div');
    badges.className = 'ns-badges';
    badges.setAttribute('role', 'group');
    badges.setAttribute('aria-label', '88x31 badges');

    for (const [filename, alt] of BADGES) {
        const image = document.createElement('img');
        image.src = `https://88x31.nl/gifs/${filename}`;
        image.alt = alt;
        image.width = 88;
        image.height = 31;
        image.loading = 'lazy';
        image.decoding = 'async';
        badges.append(image);
    }

    footerTop.after(badges);
}

export function destroy() {
    document.querySelector('.ns-badges')?.remove();
}