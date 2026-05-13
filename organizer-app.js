function orgApp() {
    return {
        tab: 'home', formStep: 1, selectedEvent: null,
        channelDropdownOpen: false,
        bc: new BroadcastChannel('parat-sync'),
        events: [
            { id: 1, title: 'Retirement Excursion to SMK', image: 'assets/elderly.png', date: '05/05', time: '13:00-16:00', spots: 3, location: 'Odense', points: 15, skills: ['First aid'], desc: 'As a volunteer with the Red Cross, you will support community initiatives, assist individuals in need, and help respond to local emergencies.', extraNotes: ['Meet at 8:00 am exact','Register yourself at desk','Lunch is provided','Bring own water','Rain jacket'] },
            { id: 2, title: 'Homeless Kitchen Aid', image: 'assets/kitchen.png', date: '12/05', time: '13:00-16:00', spots: 5, location: 'Amager', points: 12, skills: ['Food Handling','Teamwork'], desc: 'Prepare and serve warm meals to those in need at the City Mission. Tasks include food prep, serving, and cleanup.', extraNotes: ['Wear closed-toe shoes','Hairnet provided','Arrive 15 min early'] },
            { id: 3, title: 'Music Concert Copenhagen', image: 'assets/concert.png', date: '15/05', time: '13:00-16:00', spots: 1, location: 'Copenhagen', points: 20, skills: ['First aid'], desc: 'Support the Red Cross at a large outdoor music concert. Help with crowd safety and first aid stations.', extraNotes: ['Meet at 8:00 am exact','Register yourself at desk','Lunch is provided'] }
        ],
        volunteers: [
            { id: 1, name: 'Lauryn Hill', avatar: 'https://i.pravatar.cc/100?img=47', present: false },
            { id: 2, name: 'Mac Miller', avatar: 'https://i.pravatar.cc/100?img=12', present: false },
            { id: 3, name: 'John Doe', avatar: 'https://i.pravatar.cc/100?img=33', present: true },
            { id: 4, name: 'Jane Smith', avatar: 'https://i.pravatar.cc/100?img=5', present: false }
        ],
        chatData: {
            1: { name: 'Retirement Excursion to SMK', online: 8, channels: ['Global','Logistics','First Aid Team'], activeChannel: 'Global', channelMessages: {
                'Global': [
                    { sender:'Ivan', avatar:'https://i.pravatar.cc/100?img=12', time:'29/4 19:00', text:'Hey Guys, thanks for coming today', color:'#E4002B' },
                    { sender:'June', avatar:'https://i.pravatar.cc/100?img=47', time:'29/4 19:08', text:'thanks for coming today!!', color:'#2196F3' },
                    { type:'date', text:'29/4/2024' },
                    { sender:'Ivan', avatar:'https://i.pravatar.cc/100?img=12', time:'29/4 19:08', text:'Make sure to let me know when u are coming again next sunday.', color:'#E4002B' },
                    { sender:'Mac', avatar:'https://i.pravatar.cc/100?img=33', time:'29/4 19:08', text:'Sure!', color:'#10B981' }
                ],
                'Logistics': [
                    { sender:'Chris', avatar:'https://i.pravatar.cc/100?img=14', time:'30/4 09:00', text:'Bus is booked for 12:30 pickup', color:'#E4002B' },
                    { sender:'Jacob', avatar:'https://i.pravatar.cc/100?img=15', time:'30/4 09:15', text:'@June Organizer do we need extra wheelchairs?', color:'#F59E0B', mention:'June Organizer' },
                    { sender:'Chris', avatar:'https://i.pravatar.cc/100?img=14', time:'30/4 09:20', text:'Yes, at least 3. I will handle the lunch boxes.', color:'#E4002B' }
                ],
                'First Aid Team': [
                    { sender:'Mac', avatar:'https://i.pravatar.cc/100?img=33', time:'30/4 10:00', text:'First aid kits restocked ✅', color:'#10B981' },
                    { sender:'Ivan', avatar:'https://i.pravatar.cc/100?img=12', time:'30/4 10:05', text:'Perfect. @June Organizer please confirm the AED location', color:'#E4002B', mention:'June Organizer' }
                ]
            }, pings: { 'Logistics': 1, 'First Aid Team': 1 } },
            2: { name: 'Homeless Kitchen Aid', online: 5, channels: ['Global','Kitchen Prep','Serving'], activeChannel: 'Global', channelMessages: {
                'Global': [
                    { sender:'Sarah', avatar:'https://i.pravatar.cc/100?img=5', time:'01/05 10:00', text:'Who is bringing extra gloves?', color:'#E4002B' },
                    { sender:'Mac', avatar:'https://i.pravatar.cc/100?img=33', time:'01/05 10:05', text:'I can bring some!', color:'#10B981' }
                ],
                'Kitchen Prep': [
                    { sender:'Sarah', avatar:'https://i.pravatar.cc/100?img=5', time:'02/05 08:00', text:'Menu: soup, bread rolls, fruit salad', color:'#E4002B' },
                    { sender:'Mac', avatar:'https://i.pravatar.cc/100?img=33', time:'02/05 08:10', text:'@June Organizer can we get more bread from the bakery?', color:'#10B981', mention:'June Organizer' }
                ],
                'Serving': [
                    { sender:'Sarah', avatar:'https://i.pravatar.cc/100?img=5', time:'02/05 09:00', text:'Serving starts at 12:00 sharp, everyone wear aprons', color:'#E4002B' }
                ]
            }, pings: { 'Kitchen Prep': 1 } },
            3: { name: 'Music Concert Copenhagen', online: 12, channels: ['Global','Stage Setup','Safety'], activeChannel: 'Global', channelMessages: {
                'Global': [
                    { sender:'Ivan', avatar:'https://i.pravatar.cc/100?img=12', time:'02/05 14:00', text:'Excited for the concert setup!', color:'#E4002B' },
                    { sender:'June', avatar:'https://i.pravatar.cc/100?img=47', time:'02/05 14:05', text:'Same here, see you all there!', color:'#2196F3' }
                ],
                'Stage Setup': [
                    { sender:'Ivan', avatar:'https://i.pravatar.cc/100?img=12', time:'03/05 08:00', text:'Stage equipment arrives at 9am', color:'#E4002B' },
                    { sender:'Jacob', avatar:'https://i.pravatar.cc/100?img=15', time:'03/05 08:30', text:'I have the tools. Need 4 extra hands for rigging', color:'#F59E0B' }
                ],
                'Safety': [
                    { sender:'Ivan', avatar:'https://i.pravatar.cc/100?img=12', time:'03/05 09:00', text:'@June Organizer emergency exits map attached to bulletin', color:'#E4002B', mention:'June Organizer' },
                    { sender:'Mac', avatar:'https://i.pravatar.cc/100?img=33', time:'03/05 09:15', text:'Fire extinguishers checked ✅', color:'#10B981' }
                ]
            }, pings: { 'Safety': 1 } }
        },
        currentChatId: null,
        chatInput: '',
        // Members with attendance for each event
        eventMembers: {
            1: {
                admins: [
                    { name: 'Ivan', avatar: 'https://i.pravatar.cc/100?img=12' },
                    { name: 'June', avatar: 'https://i.pravatar.cc/100?img=47' }
                ],
                redCross: [
                    { name: 'Chris', avatar: 'https://i.pravatar.cc/100?img=14' },
                    { name: 'Jacob', avatar: 'https://i.pravatar.cc/100?img=15' }
                ],
                volunteers: [
                    { name: 'mac', avatar: 'https://i.pravatar.cc/100?img=33', status: 'CANCELLED' },
                    { name: 'mac', avatar: 'https://i.pravatar.cc/100?img=34', status: 'PRESENT' },
                    { name: 'mac', avatar: 'https://i.pravatar.cc/100?img=35', status: 'ABSENT' },
                    { name: 'mac', avatar: 'https://i.pravatar.cc/100?img=36', status: 'PENDING' },
                    { name: 'mac', avatar: 'https://i.pravatar.cc/100?img=37', status: 'PENDING' },
                    { name: 'mac', avatar: 'https://i.pravatar.cc/100?img=38', status: 'PENDING' },
                    { name: 'mac', avatar: 'https://i.pravatar.cc/100?img=39', status: 'PENDING' },
                    { name: 'mac', avatar: 'https://i.pravatar.cc/100?img=40', status: 'PENDING' },
                    { name: 'mac', avatar: 'https://i.pravatar.cc/100?img=41', status: 'PENDING' }
                ]
            },
            2: {
                admins: [
                    { name: 'Ivan', avatar: 'https://i.pravatar.cc/100?img=12' },
                    { name: 'June', avatar: 'https://i.pravatar.cc/100?img=47' }
                ],
                redCross: [
                    { name: 'Chris', avatar: 'https://i.pravatar.cc/100?img=14' }
                ],
                volunteers: [
                    { name: 'mac', avatar: 'https://i.pravatar.cc/100?img=33', status: 'ABSENT' },
                    { name: 'mac', avatar: 'https://i.pravatar.cc/100?img=34', status: 'PRESENT' },
                    { name: 'mac', avatar: 'https://i.pravatar.cc/100?img=35', status: 'PENDING' },
                    { name: 'mac', avatar: 'https://i.pravatar.cc/100?img=36', status: 'PENDING' },
                    { name: 'mac', avatar: 'https://i.pravatar.cc/100?img=37', status: 'PENDING' }
                ]
            },
            3: {
                admins: [
                    { name: 'Ivan', avatar: 'https://i.pravatar.cc/100?img=12' }
                ],
                redCross: [
                    { name: 'Jacob', avatar: 'https://i.pravatar.cc/100?img=15' }
                ],
                volunteers: [
                    { name: 'mac', avatar: 'https://i.pravatar.cc/100?img=33', status: 'PRESENT' },
                    { name: 'mac', avatar: 'https://i.pravatar.cc/100?img=34', status: 'CANCELLED' },
                    { name: 'mac', avatar: 'https://i.pravatar.cc/100?img=35', status: 'PENDING' }
                ]
            }
        },

        openEventInfo(ev) {
            this.selectedEvent = ev;
            this.tab = 'eventInfo';
        },

        openChat(evId) {
            this.currentChatId = evId;
            this.channelDropdownOpen = false;
            this.tab = 'chat';
        },

        openMembers(evId) {
            this.selectedEvent = this.events.find(e => e.id === evId);
            this.tab = 'members';
        },

        switchChannel(evId, channel) {
            this.chatData[evId].activeChannel = channel;
            if (this.chatData[evId].pings) this.chatData[evId].pings[channel] = 0;
            this.channelDropdownOpen = false;
        },

        sendChat() {
            if (!this.chatInput.trim() || !this.currentChatId) return;
            const cd = this.chatData[this.currentChatId];
            const ch = cd.activeChannel || 'Global';
            if (!cd.channelMessages[ch]) cd.channelMessages[ch] = [];
            cd.channelMessages[ch].push({
                sender: 'June (You)',
                avatar: 'https://i.pravatar.cc/100?img=5',
                time: new Date().toLocaleString('en-GB', {day:'2-digit', month:'2-digit', hour:'2-digit', minute:'2-digit'}),
                text: this.chatInput.trim(),
                color: '#7C3AED'
            });
            this.chatInput = '';
            this.$nextTick(() => {
                const el = document.getElementById('chat-messages');
                if (el) el.scrollTop = el.scrollHeight;
            });
        },

        cycleStatus(vol) {
            // CANCELLED is read-only (only user can cancel)
            if (vol.status === 'CANCELLED') return;
            // PENDING -> PRESENT or ABSENT
            if (vol.status === 'PENDING') {
                vol.status = 'PRESENT';
            } else if (vol.status === 'PRESENT') {
                vol.status = 'ABSENT';
            } else if (vol.status === 'ABSENT') {
                vol.status = 'PRESENT';
            }
        },

        setStatus(vol, newStatus) {
            vol.status = newStatus;
        },

        statusColor(status) {
            switch(status) {
                case 'CANCELLED': return 'bg-yellow-300 text-yellow-900';
                case 'PRESENT': return 'bg-green-400 text-green-900';
                case 'ABSENT': return 'bg-gray-200 text-gray-700';
                case 'PENDING': return 'bg-blue-100 text-blue-800';
                default: return 'bg-gray-100 text-gray-600';
            }
        },

        toggleAttendance(vol) {
            vol.present = !vol.present;
            if (vol.present) {
                this.bc.postMessage({ type: 'ATTENDANCE_RECORDED', eventName: this.selectedEvent?.title, pointsAwarded: 10 });
            }
        }
    }
}
