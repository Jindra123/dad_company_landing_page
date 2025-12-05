export default function Footer() {
    return (
        <footer className="bg-slate-950 text-slate-400 py-8 text-center border-t border-slate-900">
            <div className="container mx-auto">
                <p className="text-sm font-medium">&copy; {new Date().getFullYear()} FoilCo. All rights reserved.</p>
            </div>
        </footer>
    );
}