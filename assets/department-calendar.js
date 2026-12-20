(function () {
    const sheetUrl = 'https://docs.google.com/spreadsheets/d/1scIcmvvHltwUOo3VOoR3NVLLsUvw5_jKIqxq6vvhEBs/export?format=csv&gid=942999418';
    const dateFormatter = new Intl.DateTimeFormat('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric'
    });
    const longDateFormatter = new Intl.DateTimeFormat('en-IN', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    });
    const monthFormatter = new Intl.DateTimeFormat('en-IN', {
        month: 'long',
        year: 'numeric'
    });

    function parseCsv(text) {
        const rows = [];
        let row = [];
        let field = '';
        let inQuotes = false;

        text = text.replace(/^\uFEFF/, '');

        for (let i = 0; i < text.length; i += 1) {
            const character = text[i];

            if (character === '"') {
                if (inQuotes && text[i + 1] === '"') {
                    field += '"';
                    i += 1;
                } else {
                    inQuotes = !inQuotes;
                }
            } else if (character === ',' && !inQuotes) {
                row.push(field);
                field = '';
            } else if ((character === '\n' || character === '\r') && !inQuotes) {
                if (character === '\r' && text[i + 1] === '\n') {
                    i += 1;
                }
                row.push(field);
                if (row.some(function (value) { return value.trim(); })) {
                    rows.push(row);
                }
                row = [];
                field = '';
            } else {
                field += character;
            }
        }

        row.push(field);
        if (row.some(function (value) { return value.trim(); })) {
            rows.push(row);
        }

        return rows;
    }

    function parseDate(value) {
        const match = value.trim().match(/^(\d{1,2})\/(\d{1,2})\/(\d{2,4})$/);
        if (!match) {
            return null;
        }

        const day = Number(match[1]);
        const month = Number(match[2]) - 1;
        let year = Number(match[3]);
        if (year < 100) {
            year += 2000;
        }

        const date = new Date(year, month, day);
        if (date.getFullYear() !== year || date.getMonth() !== month || date.getDate() !== day) {
            return null;
        }
        return date;
    }

    function readSchedule(csv) {
        const rows = parseCsv(csv);
        const headerIndex = rows.findIndex(function (row) {
            return row.some(function (value) {
                return value.trim().toLowerCase() === 'planned activity';
            });
        });

        if (headerIndex < 0) {
            throw new Error('The schedule sheet does not contain a Planned Activity column.');
        }

        const headers = rows[headerIndex].map(function (value) { return value.trim().toLowerCase(); });
        const serialColumn = headers.indexOf('s no');
        const dateColumn = headers.indexOf('date');
        const activityColumn = headers.indexOf('planned activity');
        const statusColumn = headers.indexOf('status');
        if (dateColumn < 0 || activityColumn < 0 || statusColumn < 0) {
            throw new Error('The schedule sheet is missing a required Date, Planned Activity, or Status column.');
        }

        const events = rows.slice(headerIndex + 1).reduce(function (result, values) {
            if (serialColumn >= 0 && !/^\d+$/.test((values[serialColumn] || '').trim())) {
                return result;
            }

            const activity = (values[activityColumn] || '').trim();
            if (!activity) {
                return result;
            }

            const dateText = (values[dateColumn] || '').trim();
            const date = parseDate(dateText);
            if (!date) {
                throw new Error('Could not read the schedule date "' + dateText + '" for "' + activity + '".');
            }

            result.push({
                date: date,
                activity: activity,
                status: (values[statusColumn] || '').trim() || 'Status not provided'
            });
            return result;
        }, []);

        if (!events.length) {
            throw new Error('No planned activities were found in the schedule sheet.');
        }

        events.sort(function (left, right) { return left.date - right.date; });
        const titleRow = rows.find(function (row) {
            return row.some(function (value) {
                return value.toLowerCase().includes('department academic calendar');
            });
        });

        return {
            title: titleRow ? titleRow.find(function (value) {
                return value.toLowerCase().includes('department academic calendar');
            }).trim() : 'Department Academic Calendar',
            events: events
        };
    }

    function dateKey(date) {
        return date.getFullYear() + '-' +
            String(date.getMonth() + 1).padStart(2, '0') + '-' +
            String(date.getDate()).padStart(2, '0');
    }

    function createElement(tag, className, text) {
        const element = document.createElement(tag);
        if (className) {
            element.className = className;
        }
        if (text !== undefined) {
            element.textContent = text;
        }
        return element;
    }

    function statusClass(status) {
        const normalized = status.toLowerCase();
        if (normalized.includes('progress')) {
            return 'bg-amber-100 text-amber-800';
        }
        if (normalized.includes('complete') || normalized.includes('done')) {
            return 'bg-emerald-100 text-emerald-800';
        }
        if (normalized.includes('scheduled')) {
            return 'bg-blue-100 text-blue-800';
        }
        return 'bg-slate-100 text-slate-600';
    }

    function renderPreview(events, title) {
        const preview = document.querySelector('[data-calendar-preview-list]');
        if (!preview) {
            return;
        }

        const titleElement = document.querySelector('[data-calendar-preview-title]');
        if (titleElement) {
            titleElement.textContent = title;
        }

        const status = document.querySelector('[data-calendar-preview-status]');
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const upcoming = events.filter(function (event) { return event.date >= today; }).slice(0, 3);

        preview.replaceChildren();
        if (!upcoming.length) {
            if (status) {
                status.textContent = 'No upcoming activities are listed in the schedule.';
            }
            return;
        }

        if (status) {
            status.textContent = 'Upcoming planned activities, updated from the department schedule.';
        }

        upcoming.forEach(function (event) {
            const item = createElement('li', 'bg-slate-50 border border-slate-200 rounded-2xl p-5');
            const date = createElement('p', 'text-blue-700 font-black uppercase tracking-widest text-[10px]', dateFormatter.format(event.date));
            const activity = createElement('h3', 'text-[#002147] font-bold leading-snug mt-2', event.activity);
            const eventStatus = createElement('span', 'inline-flex mt-4 px-3 py-1 rounded-full text-[10px] font-bold ' + statusClass(event.status), event.status);
            item.append(date, activity, eventStatus);
            preview.append(item);
        });
    }

    function renderCalendar(events, title) {
        const root = document.querySelector('[data-department-calendar]');
        if (!root) {
            return;
        }

        const titleElement = document.querySelector('[data-calendar-title]');
        if (titleElement) {
            titleElement.textContent = title;
        }

        const grid = root.querySelector('[data-calendar-grid]');
        const monthLabel = root.querySelector('[data-calendar-month]');
        const selectedLabel = root.querySelector('[data-selected-date]');
        const eventList = root.querySelector('[data-selected-events]');
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const initialEvent = events.find(function (event) { return event.date >= today; }) || events[0];
        let selectedDate = new Date(initialEvent.date);
        let visibleMonth = new Date(selectedDate.getFullYear(), selectedDate.getMonth(), 1);
        const eventsByDate = new Map();

        events.forEach(function (event) {
            const key = dateKey(event.date);
            if (!eventsByDate.has(key)) {
                eventsByDate.set(key, []);
            }
            eventsByDate.get(key).push(event);
        });

        function renderSelectedEvents() {
            selectedLabel.textContent = longDateFormatter.format(selectedDate);
            eventList.replaceChildren();
            const selectedEvents = eventsByDate.get(dateKey(selectedDate)) || [];
            if (!selectedEvents.length) {
                eventList.append(createElement('p', 'text-sm text-slate-500 bg-slate-50 border border-slate-200 rounded-xl p-5', 'No activities are listed for this date.'));
                return;
            }

            selectedEvents.forEach(function (event) {
                const item = createElement('article', 'border border-slate-200 rounded-2xl p-5');
                const activity = createElement('h4', 'text-[#002147] font-bold leading-snug', event.activity);
                const status = createElement('span', 'inline-flex mt-4 px-3 py-1 rounded-full text-[10px] font-bold ' + statusClass(event.status), event.status);
                item.append(activity, status);
                eventList.append(item);
            });
        }

        function renderMonth() {
            monthLabel.textContent = monthFormatter.format(visibleMonth);
            grid.replaceChildren();

            const firstDay = new Date(visibleMonth.getFullYear(), visibleMonth.getMonth(), 1);
            const dayCount = new Date(visibleMonth.getFullYear(), visibleMonth.getMonth() + 1, 0).getDate();
            const cellCount = Math.ceil((firstDay.getDay() + dayCount) / 7) * 7;

            for (let cell = 0; cell < cellCount; cell += 1) {
                const dayNumber = cell - firstDay.getDay() + 1;
                if (dayNumber < 1 || dayNumber > dayCount) {
                    const blank = createElement('div', 'calendar-day-empty');
                    blank.setAttribute('role', 'gridcell');
                    grid.append(blank);
                    continue;
                }

                const date = new Date(visibleMonth.getFullYear(), visibleMonth.getMonth(), dayNumber);
                const dayEvents = eventsByDate.get(dateKey(date)) || [];
                const isSelected = dateKey(date) === dateKey(selectedDate);
                const isToday = dateKey(date) === dateKey(today);
                const classes = ['calendar-day'];
                if (dayEvents.length) {
                    classes.push('has-events');
                }
                if (isSelected) {
                    classes.push('selected');
                }
                if (isToday) {
                    classes.push('today');
                }

                const button = createElement('button', classes.join(' '));
                button.type = 'button';
                button.setAttribute('role', 'gridcell');
                button.setAttribute('aria-pressed', String(isSelected));
                button.setAttribute('aria-label', longDateFormatter.format(date) + ', ' + dayEvents.length + (dayEvents.length === 1 ? ' activity' : ' activities'));
                button.append(createElement('span', 'calendar-day-number', String(dayNumber)));
                if (dayEvents.length) {
                    button.append(createElement('span', 'calendar-day-count', String(dayEvents.length) + (dayEvents.length === 1 ? ' activity' : ' activities')));
                }
                button.addEventListener('click', function () {
                    selectedDate = date;
                    renderMonth();
                    renderSelectedEvents();
                });
                grid.append(button);
            }
        }

        root.querySelector('[data-calendar-previous]').addEventListener('click', function () {
            visibleMonth = new Date(visibleMonth.getFullYear(), visibleMonth.getMonth() - 1, 1);
            selectedDate = new Date(visibleMonth.getFullYear(), visibleMonth.getMonth(), 1);
            renderMonth();
            renderSelectedEvents();
        });
        root.querySelector('[data-calendar-next]').addEventListener('click', function () {
            visibleMonth = new Date(visibleMonth.getFullYear(), visibleMonth.getMonth() + 1, 1);
            selectedDate = new Date(visibleMonth.getFullYear(), visibleMonth.getMonth(), 1);
            renderMonth();
            renderSelectedEvents();
        });
        root.querySelector('[data-calendar-today]').addEventListener('click', function () {
            const now = new Date();
            selectedDate = new Date(now.getFullYear(), now.getMonth(), now.getDate());
            visibleMonth = new Date(now.getFullYear(), now.getMonth(), 1);
            renderMonth();
            renderSelectedEvents();
        });

        renderMonth();
        renderSelectedEvents();
    }

    async function loadSchedule() {
        const loading = document.querySelector('[data-calendar-loading]');
        const error = document.querySelector('[data-calendar-error]');
        const content = document.querySelector('[data-calendar-content]');
        const previewStatus = document.querySelector('[data-calendar-preview-status]');

        if (loading) {
            loading.hidden = false;
        }
        if (error) {
            error.hidden = true;
        }

        try {
            const response = await fetch(sheetUrl, { cache: 'no-store' });
            if (!response.ok) {
                throw new Error('The schedule sheet returned HTTP ' + response.status + '.');
            }

            const schedule = readSchedule(await response.text());
            renderPreview(schedule.events, schedule.title);
            renderCalendar(schedule.events, schedule.title);
            if (loading) {
                loading.hidden = true;
            }
            if (content) {
                content.hidden = false;
            }
        } catch (loadError) {
            console.error('Unable to load the department calendar:', loadError);
            if (loading) {
                loading.hidden = true;
            }
            if (content) {
                content.hidden = true;
            }
            if (error) {
                error.hidden = false;
                const message = error.querySelector('[data-calendar-error-message]');
                if (message) {
                    message.textContent = 'The schedule could not be loaded. Please try again or open the source sheet.';
                }
            }
            if (previewStatus) {
                previewStatus.textContent = 'Could not load upcoming activities. Open the schedule sheet or try again later.';
                previewStatus.classList.add('text-red-700');
            }
        }
    }

    const retry = document.querySelector('[data-calendar-retry]');
    if (retry) {
        retry.addEventListener('click', loadSchedule);
    }
    loadSchedule();
}());
