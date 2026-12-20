(function () {
    const scheduleTitle = 'Department Academic Calendar 2026–2027 (Even Semester)';
    const events = [
        { date: '2026-12-21', activity: 'Commencement of classes and issue of course materials', status: 'Scheduled' },
        { date: '2026-12-21', activity: 'Activation of Google Classroom', status: 'Scheduled' },
        { date: '2026-12-21', activity: 'Class committee meeting I', status: 'Scheduled' },
        { date: '2026-12-30', activity: 'Department Startup Activities review meeting', status: 'Scheduled' },
        { date: '2026-12-30', activity: 'Zeroth Review', status: 'Scheduled' },
        { date: '2027-01-04', activity: 'Five days workshop on Revit Architecture for Autodesk Design competition', status: 'Scheduled' },
        { date: '2027-01-06', activity: 'Submission of students counseling– I Reports to HOD', status: 'Scheduled' },
        { date: '2027-01-08', activity: 'Unit 1 completion and Unit Test Result Analysis meeting', status: 'Scheduled' },
        { date: '2027-01-18', activity: 'Internship - Jointly organizing with FACEAT&P', status: 'In Progress' },
        { date: '2027-01-18', activity: 'Submission of Internal Assessment I question paper with answer key', status: 'Scheduled' },
        { date: '2027-01-20', activity: 'Five days workshop on Nemetschek software', status: 'Scheduled' },
        { date: '2027-01-26', activity: 'Unit 2 completion and Test result Analysis meeting', status: 'Scheduled' },
        { date: '2027-02-05', activity: 'IAT I Registration form submission', status: 'Scheduled' },
        { date: '2027-02-08', activity: 'Final Year Review I', status: 'Status not provided' },
        { date: '2027-02-11', activity: 'Commencement of IAT Examination I', status: 'Scheduled' },
        { date: '2027-02-22', activity: 'Retest/Improvement Test for IAT1', status: 'Scheduled' },
        { date: '2027-02-24', activity: 'Design Hackathon', status: 'Scheduled' },
        { date: '2027-02-26', activity: 'Submission of Log Books & Course content File', status: 'Scheduled' },
        { date: '2027-02-26', activity: 'Unit 3 completion and Test result Analysis', status: 'Scheduled' },
        { date: '2027-03-01', activity: 'Class committee Meeting 2', status: 'Scheduled' },
        { date: '2027-03-02', activity: 'Internal Assessment Test–I result analysis meeting', status: 'Scheduled' },
        { date: '2027-03-05', activity: 'Submission of students counseling– II Reports to HOD', status: 'Scheduled' },
        { date: '2027-03-10', activity: 'Technical Seminar', status: 'Scheduled' },
        { date: '2027-03-15', activity: 'Unit 4 completion and Test result Analysis & Final Year Review', status: 'Scheduled' },
        { date: '2027-03-31', activity: 'Alumni talk', status: 'Scheduled' },
        { date: '2027-03-31', activity: 'Submission of Internal Assessment II question paper with answer key', status: 'Scheduled' },
        { date: '2027-03-31', activity: 'Submission of students counseling– III Reports to HOD', status: 'Scheduled' },
        { date: '2027-04-06', activity: 'Unit 5 completion and Test result Analysis', status: 'Scheduled' },
        { date: '2027-04-06', activity: 'Class committee meeting 3', status: 'Scheduled' },
        { date: '2027-04-07', activity: 'Civil Conclave', status: 'Scheduled' },
        { date: '2027-04-08', activity: 'Commencement of IAT2 & Final Year Review', status: 'Scheduled' },
        { date: '2027-04-19', activity: 'Retest/Improvement Test for IAT II', status: 'Scheduled' },
        { date: '2027-04-20', activity: 'Internal Assessment Test–II Result analysis meeting', status: 'Scheduled' },
        { date: '2027-04-26', activity: 'Model Lab Examination', status: 'Scheduled' },
        { date: '2027-04-29', activity: 'Submission of Log Books & Course content File', status: 'Scheduled' },
        { date: '2027-04-30', activity: 'Last working day', status: 'Scheduled' },
        { date: '2027-05-03', activity: 'Commencement of End Semester Examination', status: 'Scheduled' }
    ].map(function (event) {
        const parts = event.date.split('-').map(Number);
        event.date = new Date(parts[0], parts[1] - 1, parts[2]);
        return event;
    });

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
            return 'status-in-progress';
        }
        if (normalized.includes('scheduled')) {
            return 'status-scheduled';
        }
        return 'status-unspecified';
    }

    function escapeCalendarText(value) {
        return value
            .replace(/\\/g, '\\\\')
            .replace(/\r\n|\r|\n/g, '\\n')
            .replace(/,/g, '\\,')
            .replace(/;/g, '\\;');
    }

    function formatCalendarDate(date) {
        return dateKey(date).replace(/-/g, '');
    }

    function createGoogleCalendarLink(event) {
        const endDate = new Date(event.date);
        endDate.setDate(endDate.getDate() + 1);
        const parameters = new URLSearchParams({
            action: 'TEMPLATE',
            text: event.activity,
            dates: formatCalendarDate(event.date) + '/' + formatCalendarDate(endDate),
            details: scheduleTitle + '\nStatus: ' + event.status
        });
        const link = createElement('a', 'calendar-google-link', 'Add to Google Calendar');
        link.href = 'https://calendar.google.com/calendar/render?' + parameters.toString();
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        return link;
    }

    function foldCalendarLine(line, encoder) {
        let folded = '';
        let byteLength = 0;

        Array.from(line).forEach(function (character) {
            const characterLength = encoder.encode(character).length;
            if (byteLength + characterLength > 75) {
                folded += '\r\n ';
                byteLength = 1;
            }
            folded += character;
            byteLength += characterLength;
        });

        return folded;
    }

    function downloadCalendar() {
        const encoder = new TextEncoder();
        const timestamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');
        const lines = [
            'BEGIN:VCALENDAR',
            'VERSION:2.0',
            'PRODID:-//PET Engineering College//Civil Engineering Department Calendar//EN',
            'CALSCALE:GREGORIAN',
            'METHOD:PUBLISH',
            'X-WR-CALNAME:' + escapeCalendarText(scheduleTitle)
        ];

        events.forEach(function (event, index) {
            const endDate = new Date(event.date);
            endDate.setDate(endDate.getDate() + 1);
            lines.push(
                'BEGIN:VEVENT',
                'UID:' + dateKey(event.date) + '-' + (index + 1) + '@petengg.ac.in',
                'DTSTAMP:' + timestamp,
                'DTSTART;VALUE=DATE:' + formatCalendarDate(event.date),
                'DTEND;VALUE=DATE:' + formatCalendarDate(endDate),
                'SUMMARY:' + escapeCalendarText(event.activity),
                'DESCRIPTION:' + escapeCalendarText(scheduleTitle + '\nStatus: ' + event.status),
                'END:VEVENT'
            );
        });
        lines.push('END:VCALENDAR');

        const calendarText = lines.map(function (line) {
            return foldCalendarLine(line, encoder);
        }).join('\r\n') + '\r\n';
        const file = new Blob([calendarText], { type: 'text/calendar;charset=utf-8' });
        const url = URL.createObjectURL(file);
        const link = createElement('a');
        link.href = url;
        link.download = 'petec-civil-department-calendar-2026-27.ics';
        document.body.append(link);
        link.click();
        link.remove();
        window.setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    }

    function renderPreview() {
        const preview = document.querySelector('[data-calendar-preview-list]');
        if (!preview) {
            return;
        }

        const title = document.querySelector('[data-calendar-preview-title]');
        const status = document.querySelector('[data-calendar-preview-status]');
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const upcoming = events.filter(function (event) { return event.date >= today; }).slice(0, 3);

        if (title) {
            title.textContent = scheduleTitle;
        }
        preview.replaceChildren();

        if (!upcoming.length) {
            if (status) {
                status.textContent = 'No upcoming activities are listed in this calendar.';
            }
            return;
        }
        if (status) {
            status.textContent = 'Upcoming planned activities for the even semester.';
        }

        upcoming.forEach(function (event) {
            const item = createElement('li', 'dept-calendar-item');
            item.append(
                createElement('p', 'dept-calendar-date', dateFormatter.format(event.date)),
                createElement('h3', 'dept-calendar-activity', event.activity),
                createElement('span', 'dept-calendar-badge ' + statusClass(event.status), event.status)
            );
            preview.append(item);
        });
    }

    function renderCalendar() {
        const root = document.querySelector('[data-department-calendar]');
        if (!root) {
            return;
        }

        const title = document.querySelector('[data-calendar-title]');
        if (title) {
            title.textContent = scheduleTitle;
        }

        const grid = root.querySelector('[data-calendar-grid]');
        const monthLabel = root.querySelector('[data-calendar-month]');
        const selectedLabel = root.querySelector('[data-selected-date]');
        const eventCount = root.querySelector('[data-selected-count]');
        const eventList = root.querySelector('[data-selected-events]');
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const initialEvent = events.find(function (event) { return event.date >= today; }) || events[events.length - 1];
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
            const selectedEvents = eventsByDate.get(dateKey(selectedDate)) || [];
            selectedLabel.textContent = longDateFormatter.format(selectedDate);
            eventCount.textContent = selectedEvents.length + (selectedEvents.length === 1 ? ' planned activity' : ' planned activities');
            eventList.replaceChildren();

            if (!selectedEvents.length) {
                eventList.append(createElement('p', 'calendar-empty', 'No activities are scheduled for this date.'));
                return;
            }

            selectedEvents.forEach(function (event) {
                const item = createElement('article', 'agenda-event');
                item.append(
                    createElement('h3', 'agenda-event-title', event.activity),
                    createElement('span', 'status-pill ' + statusClass(event.status), event.status),
                    createGoogleCalendarLink(event)
                );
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
                const selected = dateKey(date) === dateKey(selectedDate);
                const isToday = dateKey(date) === dateKey(today);
                const classes = ['calendar-day'];

                if (dayEvents.length) {
                    classes.push('has-events');
                }
                if (selected) {
                    classes.push('is-selected');
                }
                if (isToday) {
                    classes.push('is-today');
                }

                const button = createElement('button', classes.join(' '));
                button.type = 'button';
                button.setAttribute('role', 'gridcell');
                button.setAttribute('aria-pressed', String(selected));
                button.setAttribute('aria-label', longDateFormatter.format(date) + ', ' + dayEvents.length + (dayEvents.length === 1 ? ' activity' : ' activities'));
                button.dataset.date = dateKey(date);
                button.append(createElement('span', 'calendar-day-number', String(dayNumber)));
                if (dayEvents.length) {
                    button.append(createElement('span', 'calendar-day-count', String(dayEvents.length)));
                }
                button.addEventListener('click', function () {
                    selectedDate = date;
                    renderMonth();
                    renderSelectedEvents();
                    grid.querySelector('[data-date="' + dateKey(date) + '"]').focus();
                });
                grid.append(button);
            }
        }

        function moveMonth(amount) {
            visibleMonth = new Date(visibleMonth.getFullYear(), visibleMonth.getMonth() + amount, 1);
            const firstEvent = events.find(function (event) {
                return event.date.getFullYear() === visibleMonth.getFullYear() &&
                    event.date.getMonth() === visibleMonth.getMonth();
            });
            selectedDate = firstEvent ? new Date(firstEvent.date) : new Date(visibleMonth.getFullYear(), visibleMonth.getMonth(), 1);
            renderMonth();
            renderSelectedEvents();
        }

        root.querySelector('[data-calendar-previous]').addEventListener('click', function () { moveMonth(-1); });
        root.querySelector('[data-calendar-next]').addEventListener('click', function () { moveMonth(1); });
        root.querySelector('[data-calendar-download]').addEventListener('click', downloadCalendar);
        root.querySelector('[data-calendar-today]').addEventListener('click', function () {
            const now = new Date();
            selectedDate = new Date(now.getFullYear(), now.getMonth(), now.getDate());
            visibleMonth = new Date(now.getFullYear(), now.getMonth(), 1);
            renderMonth();
            renderSelectedEvents();
        });
        root.querySelector('[data-calendar-print]').addEventListener('click', function () { window.print(); });

        renderMonth();
        renderSelectedEvents();
    }

    renderPreview();
    renderCalendar();
}());
