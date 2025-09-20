document.addEventListener('DOMContentLoaded', () => {
            const animeGrid = document.getElementById('anime-grid');
            const animeDetail = document.getElementById('anime-detail');
            const loader = document.getElementById('loader');
            const searchInput = document.getElementById('search-input');
            const searchBtn = document.getElementById('search-btn');
            const prevPageBtn = document.getElementById('prev-page');
            const nextPageBtn = document.getElementById('next-page');
            const pageInfo = document.getElementById('page-info');
            const filterBtns = document.querySelectorAll('.filter-btn');
            
            let currentPage = 1;
            let currentQuery = '';
            let currentFilter = 'all';
            
            // Initial load - fetch popular anime
            fetchAnime('', currentPage);
            
            // Search functionality
            searchBtn.addEventListener('click', () => {
                const query = searchInput.value.trim();
                currentQuery = query;
                currentPage = 1;
                fetchAnime(query, currentPage);
            });
            
            searchInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    const query = searchInput.value.trim();
                    currentQuery = query;
                    currentPage = 1;
                    fetchAnime(query, currentPage);
                }
            });
            
            // Pagination
            prevPageBtn.addEventListener('click', () => {
                if (currentPage > 1) {
                    currentPage--;
                    fetchAnime(currentQuery, currentPage);
                }
            });
            
            nextPageBtn.addEventListener('click', () => {
                currentPage++;
                fetchAnime(currentQuery, currentPage);
            });
            
            // Filter buttons
            filterBtns.forEach(btn => {
                btn.addEventListener('click', () => {
                    filterBtns.forEach(b => b.classList.remove('active'));
                    btn.classList.add('active');
                    currentFilter = btn.dataset.filter;
                    currentPage = 1;
                    fetchAnime(currentQuery, currentPage, currentFilter);
                });
            });
            
            function fetchAnime(query = '', page = 1, filter = 'all') {
                loader.style.display = 'block';
                animeGrid.innerHTML = '';
                
                let url = `https://api.jikan.moe/v4/anime?page=${page}&limit=12`;
                
                if (query) {
                    url += `&q=${query}`;
                }
                
                if (filter !== 'all') {
                    url += `&type=${filter}`;
                }
                
                fetch(url)
                    .then(response => response.json())
                    .then(data => {
                        loader.style.display = 'none';
                        displayAnime(data.data);
                        updatePagination(data.pagination);
                    })
                    .catch(error => {
                        loader.style.display = 'none';
                        animeGrid.innerHTML = `
                            <div class="error">
                                <p>Failed to fetch data. Please try again later.</p>
                                <p>${error}</p>
                            </div>
                        `;
                    });
            }
            
            function displayAnime(animeList) {
                animeGrid.innerHTML = '';
                
                if (!animeList || animeList.length === 0) {
                    animeGrid.innerHTML = '<p style="grid-column: 1 / -1; text-align: center; font-size: 1.2rem;">No anime found. Try a different search.</p>';
                    return;
                }
                
                animeList.forEach(anime => {
                    const animeCard = document.createElement('div');
                    animeCard.className = 'anime-card';
                    
                    animeCard.innerHTML = `
                        <img src="${anime.images?.jpg?.image_url || 'https://via.placeholder.com/300x400/162b4d/ffffff?text=No+Image'}" alt="${anime.title}">
                        <div class="anime-info">
                            <h3 class="anime-title">${anime.title}</h3>
                            <div class="anime-details">
                                <p><i class="fas fa-tv"></i> Type: ${anime.type || 'N/A'}</p>
                                <p><i class="fas fa-play-circle"></i> Episodes: ${anime.episodes || 'N/A'}</p>
                                <p><i class="fas fa-star"></i> Score: ${anime.score || 'N/A'}</p>
                                <p><i class="fas fa-calendar"></i> Year: ${anime.year || 'N/A'}</p>
                            </div>
                            <button class="view-btn" data-id="${anime.mal_id}">View Details <i class="fas fa-arrow-right"></i></button>
                        </div>
                    `;
                    
                    animeGrid.appendChild(animeCard);
                });
                
                // Add event listeners to view buttons
                document.querySelectorAll('.view-btn').forEach(button => {
                    button.addEventListener('click', (e) => {
                        const animeId = e.target.getAttribute('data-id');
                        showAnimeDetail(animeId);
                    });
                });
            }
            
            function updatePagination(pagination) {
                pageInfo.textContent = `Page ${currentPage}`;
                
                if (!pagination) {
                    prevPageBtn.disabled = true;
                    nextPageBtn.disabled = true;
                    return;
                }
                
                prevPageBtn.disabled = !pagination.has_previous_page;
                nextPageBtn.disabled = !pagination.has_next_page;
            }
            
            function showAnimeDetail(animeId) {
                loader.style.display = 'block';
                animeGrid.style.display = 'none';
                document.getElementById('pagination').style.display = 'none';
                
                fetch(`https://api.jikan.moe/v4/anime/${animeId}`)
                    .then(response => response.json())
                    .then(data => {
                        loader.style.display = 'none';
                        displayAnimeDetail(data.data);
                    })
                    .catch(error => {
                        loader.style.display = 'none';
                        animeDetail.innerHTML = `
                            <button class="back-btn" id="back-btn"><i class="fas fa-arrow-left"></i> Back to List</button>
                            <p>Failed to fetch anime details. Please try again later.</p>
                            <p>${error}</p>
                        `;
                        animeDetail.style.display = 'block';
                        addBackButtonListener();
                    });
            }
            
            function displayAnimeDetail(anime) {
                animeDetail.innerHTML = `
                    <button class="back-btn" id="back-btn"><i class="fas fa-arrow-left"></i> Back to List</button>
                    <div class="detail-content">
                        <div class="detail-poster">
                            <img src="${anime.images?.jpg?.large_image_url || anime.images?.jpg?.image_url || 'https://via.placeholder.com/400x600/162b4d/ffffff?text=No+Image'}" alt="${anime.title}">
                        </div>
                        <div class="detail-info">
                            <h2 class="detail-title">${anime.title}</h2>
                            <div class="detail-score"><i class="fas fa-star"></i> Score: ${anime.score || 'N/A'}</div>
                            <p class="detail-text">${anime.synopsis || 'No synopsis available.'}</p>
                            <p class="detail-text"><strong><i class="fas fa-tv"></i> Type:</strong> ${anime.type || 'N/A'}</p>
                            <p class="detail-text"><strong><i class="fas fa-play-circle"></i> Episodes:</strong> ${anime.episodes || 'N/A'}</p>
                            <p class="detail-text"><strong><i class="fas fa-calendar"></i> Aired:</strong> ${anime.aired?.string || 'N/A'}</p>
                            <p class="detail-text"><strong><i class="fas fa-clock"></i> Duration:</strong> ${anime.duration || 'N/A'}</p>
                            <p class="detail-text"><strong><i class="fas fa-tags"></i> Genres:</strong> ${anime.genres?.map(genre => genre.name).join(', ') || 'N/A'}</p>
                            <p class="detail-text"><strong><i class="fas fa-building"></i> Studios:</strong> ${anime.studios?.map(studio => studio.name).join(', ') || 'N/A'}</p>
                            <p class="detail-text"><strong><i class="fas fa-link"></i> URL:</strong> <a href="${anime.url}" target="_blank" style="color: #ffaa33;">View on MyAnimeList</a></p>
                        </div>
                    </div>
                `;
                
                animeDetail.style.display = 'block';
                addBackButtonListener();
            }
            
            function addBackButtonListener() {
                document.getElementById('back-btn').addEventListener('click', () => {
                    animeDetail.style.display = 'none';
                    animeGrid.style.display = 'grid';
                    document.getElementById('pagination').style.display = 'flex';
                });
            }
        });