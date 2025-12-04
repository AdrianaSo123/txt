# TXT MOA Hub 🎵

A fan community website for TXT (Tomorrow X Together) fans to connect and stay updated!

## Features

- **Latest News & Updates**: Stay informed about TXT's latest activities, album releases, and achievements
- **Member Profiles**: Get to know all five TXT members with their interactive carousel
- **Community Board**: Share thoughts and connect with fellow MOAs worldwide
- **Upcoming Events**: Never miss fan meetings, concerts, or special events
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices

## About TXT Members

- **Yeonjun** - Leader, Main Dancer, Vocalist, Rapper
- **Soobin** - Leader, Vocalist
- **Beomgyu** - Vocalist, Visual
- **Taehyun** - Main Vocalist
- **Huening Kai** - Vocalist, Maknae

## How to Use

1. Open `index.html` in your web browser
2. Navigate through different sections using the menu
3. Share posts on the community board to connect with other fans
4. Check the events section for upcoming activities

## Customization

### Adding Member Photos
Place member photos in the `assets/images/` folder and update the placeholder divs in `index.html`:

```html
<div class="member-photo">
    <img src="assets/images/yeonjun.jpg" alt="Yeonjun">
</div>
```

### Adding News Articles
Add new news cards in the news-grid section of `index.html`:

```html
<div class="news-card">
    <div class="news-date">Your Date</div>
    <h3>Your Title</h3>
    <p>Your description</p>
    <a href="#" class="read-more">Read More →</a>
</div>
```

### Customizing Colors
Edit the CSS variables in `styles.css`:

```css
:root {
    --primary-color: #0A84FF;
    --secondary-color: #FF6B9D;
    --accent-color: #FFD60A;
}
```

## Technologies Used

- HTML5
- CSS3 (with modern features like Grid and Flexbox)
- JavaScript (Vanilla)
- Google Fonts (Poppins)

## Future Enhancements

- User authentication and profiles
- Real-time chat feature
- Photo gallery section
- Music player integration
- Event calendar with reminders
- Backend integration for persistent data storage

## Disclaimer

This is an unofficial fan-made website. Not affiliated with Big Hit Music or HYBE Corporation.

## License

This project is open source and available for personal use and modification.

---

Made with 💙 by MOAs, for MOAs
